#!/usr/bin/env node
/**
 * Atlas token build.
 *
 * Source of truth: /tokens/**\/*.json in the W3C Design Tokens (DTCG) format
 * ($value / $type / $description, aliases written as {group.token}). The same
 * files can be consumed by Style Dictionary v4 (which reads DTCG natively); this
 * script exists so we control three things Style Dictionary does not do out of the box:
 *
 *   1. Layer rules: component -> semantic -> primitive. A component token that
 *      aliases a primitive, or a semantic token that aliases a component token,
 *      fails the build.
 *   2. Alias chains are preserved in CSS (var(--atlas-button-primary-background)
 *      -> var(--atlas-color-action-primary-default) -> var(--atlas-color-blue-600)),
 *      so a theme only needs to swap the semantic layer.
 *   3. Modes: light/dark colour themes, mobile/tablet/desktop layout modes and
 *      reduced-motion overrides, emitted to CSS and to a Figma-variables export.
 *
 * Outputs:
 *   src/tokens/generated/tokens.css      CSS custom properties (all layers, all modes)
 *   src/tokens/generated/tokens.ts       Typed token metadata for docs + inspector
 *   tokens/build/figma-variables.json    Collections/modes payload for Figma variables
 *   tokens/build/tokens.resolved.json    Flat resolved values per mode
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokenDir = join(root, 'tokens');
const PREFIX = 'atlas';
const KEYWORDS = new Set(['transparent', 'none', 'currentColor', 'inherit']);

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const listJson = (dir) => readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => join(dir, f));

/** Flatten a DTCG tree into token records, inheriting $type from groups. */
function flatten(tree, { layer, source }, path = [], inheritedType) {
  const out = [];
  const type = tree.$type ?? inheritedType;
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith('$') || typeof node !== 'object' || node === null) continue;
    const p = [...path, key];
    if ('$value' in node) {
      out.push({
        name: p.join('.'),
        path: p,
        cssVar: `--${PREFIX}-${p.join('-')}`,
        type: node.$type ?? type,
        value: node.$value,
        description: node.$description ?? '',
        modes: node.$extensions?.atlas?.modes,
        reducedMotion: node.$extensions?.atlas?.reducedMotion,
        layer,
        source: relative(root, source),
      });
    } else {
      out.push(...flatten(node, { layer, source }, p, type));
    }
  }
  return out;
}

const load = (layer, files) => files.flatMap((f) => flatten(readJson(f), { layer, source: f }));

const primitives = load('primitive', listJson(join(tokenDir, 'primitives')));
const semanticBase = load('semantic', [join(tokenDir, 'semantic/base.json'), join(tokenDir, 'semantic/responsive.json')]);
const semanticLight = load('semantic', [join(tokenDir, 'semantic/color.light.json')]);
const semanticDark = load('semantic', [join(tokenDir, 'semantic/color.dark.json')]);
const components = load('component', listJson(join(tokenDir, 'component')));

const errors = [];

// --- Theme parity: every light token must exist in dark and vice versa.
const lightNames = new Set(semanticLight.map((t) => t.name));
const darkNames = new Set(semanticDark.map((t) => t.name));
for (const n of lightNames) if (!darkNames.has(n)) errors.push(`Theme parity: "${n}" missing from dark theme`);
for (const n of darkNames) if (!lightNames.has(n)) errors.push(`Theme parity: "${n}" missing from light theme`);

// Registry of every token name -> record (light used as the canonical semantic record).
const all = [...primitives, ...semanticBase, ...semanticLight, ...components];
const byName = new Map();
for (const t of all) {
  if (byName.has(t.name)) errors.push(`Duplicate token name "${t.name}" (${t.source} and ${byName.get(t.name).source})`);
  byName.set(t.name, t);
}
const darkByName = new Map(semanticDark.map((t) => [t.name, t]));

const ALIAS = /\{([^}]+)\}/g;
const refsOf = (value) => (typeof value === 'string' ? [...value.matchAll(ALIAS)].map((m) => m[1]) : []);

// --- Layer rules + unresolved aliases.
const allowed = { primitive: [], semantic: ['primitive', 'semantic'], component: ['semantic'] };
function checkRefs(t, value, label = '') {
  for (const ref of refsOf(value)) {
    const target = byName.get(ref);
    if (!target) {
      errors.push(`Unresolved alias {${ref}} in ${t.name}${label}`);
      continue;
    }
    if (!allowed[t.layer].includes(target.layer)) {
      errors.push(`Layer violation: ${t.layer} token "${t.name}" references ${target.layer} token "${ref}"`);
    }
  }
  if (t.layer !== 'primitive' && typeof value === 'string' && refsOf(value).length === 0 && !KEYWORDS.has(value) && t.type !== 'number') {
    errors.push(`Hardcoded value "${value}" in ${t.layer} token "${t.name}". Alias a lower layer instead.`);
  }
}
for (const t of [...semanticBase, ...semanticLight, ...semanticDark, ...components]) {
  checkRefs(t, t.value);
  if (t.modes) for (const [m, v] of Object.entries(t.modes)) checkRefs(t, v, ` (mode ${m})`);
}

// --- Rendering helpers.
const toCssValue = (t, value) => {
  if (Array.isArray(value)) return `cubic-bezier(${value.join(', ')})`;
  if (typeof value === 'number') return String(value);
  return value.replace(ALIAS, (_, ref) => `var(--${PREFIX}-${ref.split('.').join('-')})`);
};

/** Fully resolve a token value for a theme ("light" | "dark") and layout mode. */
function resolve(name, theme = 'light', mode = 'desktop', seen = new Set()) {
  if (seen.has(name)) throw new Error(`Circular alias at ${name}`);
  seen.add(name);
  const t = (theme === 'dark' && darkByName.get(name)) || byName.get(name);
  if (!t) return undefined;
  let value = t.modes ? t.modes[mode] : t.value;
  if (Array.isArray(value)) return `cubic-bezier(${value.join(', ')})`;
  if (typeof value !== 'string') return value;
  const whole = value.match(/^\{([^}]+)\}$/);
  if (whole) return resolve(whole[1], theme, mode, seen);
  return value.replace(ALIAS, (_, ref) => String(resolve(ref, theme, mode, new Set(seen))));
}

if (errors.length) {
  console.error(`\n✖ Token build failed with ${errors.length} error(s):\n  - ${errors.join('\n  - ')}\n`);
  process.exit(1);
}

// --- CSS output.
const decl = (t, value) => `  ${t.cssVar}: ${toCssValue(t, value)};`;
const section = (title, list, pick = (t) => t.value) =>
  [`  /* ${title} */`, ...list.map((t) => decl(t, pick(t)))].join('\n');

const responsive = semanticBase.filter((t) => t.modes);
const reduced = semanticBase.filter((t) => t.reducedMotion);

const css = `/**
 * Atlas Design System tokens. GENERATED by scripts/build-tokens.mjs. Do not edit.
 * Edit the JSON files in /tokens and run \`npm run tokens\`.
 *
 * Layers: primitive (${primitives.length}) -> semantic (${semanticBase.length + semanticLight.length}) -> component (${components.length})
 */

:root,
[data-theme='light'] {
  color-scheme: light;
${section('Layer 1: primitives', primitives)}

${section('Layer 2: semantic (theme independent)', semanticBase, (t) => (t.modes ? t.modes.mobile : t.value))}

${section('Layer 2: semantic colour, light theme', semanticLight)}
}

/* Component tokens are re-declared on every themed subtree so that var() chains
   re-resolve against the nearest theme (e.g. a dark preview inside a light page). */
:root,
[data-theme] {
${section('Layer 3: component', components)}
}

[data-theme='dark'] {
  color-scheme: dark;
${section('Layer 2: semantic colour, dark theme', semanticDark)}
}

/* Responsive semantic tokens: mobile first. */
@media (min-width: 768px) {
  :root {
${responsive.map((t) => '  ' + decl(t, t.modes.tablet)).join('\n')}
  }
}
@media (min-width: 1024px) {
  :root {
${responsive.map((t) => '  ' + decl(t, t.modes.desktop)).join('\n')}
  }
}

/* Reduced motion: collapse durations so components remain functional without animation. */
@media (prefers-reduced-motion: reduce) {
  :root {
${reduced.map((t) => `    ${t.cssVar}: ${t.reducedMotion};`).join('\n')}
  }
}
`;

// --- TS metadata output.
const record = (t) => ({
  name: t.name,
  cssVar: t.cssVar,
  layer: t.layer,
  type: t.type ?? 'other',
  description: t.description,
  value: Array.isArray(t.value) ? `cubic-bezier(${t.value.join(', ')})` : t.value,
  darkValue: darkByName.has(t.name) ? darkByName.get(t.name).value : undefined,
  references: refsOf(t.value),
  resolved: {
    light: resolve(t.name, 'light'),
    dark: resolve(t.name, 'dark'),
  },
  modes: t.modes
    ? Object.fromEntries(Object.keys(t.modes).map((m) => [m, resolve(t.name, 'light', m)]))
    : undefined,
  source: t.source,
});
const records = all.map(record);
const ts = `/* GENERATED by scripts/build-tokens.mjs. Do not edit. */
export type TokenLayer = 'primitive' | 'semantic' | 'component';
export interface TokenRecord {
  name: string;
  cssVar: string;
  layer: TokenLayer;
  type: string;
  description: string;
  value: string | number;
  darkValue?: string | number;
  references: string[];
  resolved: { light: string | number | undefined; dark: string | number | undefined };
  modes?: Record<string, string | number | undefined>;
  source: string;
}
export const tokens: TokenRecord[] = ${JSON.stringify(records, null, 2)};
`;

// --- Figma variables export.
const figmaType = (t) => (t.type === 'color' ? 'COLOR' : ['dimension', 'number', 'fontWeight'].includes(t.type) ? 'FLOAT' : 'STRING');
const figmaName = (t) => t.path.join('/');
const figmaValue = (t, v) => {
  if (typeof v === 'string' && /^\{[^}]+\}$/.test(v)) return { alias: v.slice(1, -1).split('.').join('/') };
  if (typeof v === 'string' && v.endsWith('px')) return parseFloat(v);
  return v;
};
const exportable = (t) => ['color', 'dimension', 'number', 'fontWeight', 'fontFamily'].includes(t.type);
const figma = {
  $schema: 'Atlas figma-variables v1: consumed by the Figma sync (use_figma) and future Tokens Studio / REST API pipelines',
  collections: [
    { name: 'Primitives', modes: ['Value'], hiddenFromPublishing: true, variables: primitives.filter(exportable).map((t) => ({ name: figmaName(t), type: figmaType(t), description: t.description, values: { Value: figmaValue(t, t.value) } })) },
    { name: 'Semantic', modes: ['Light', 'Dark'], variables: semanticLight.filter(exportable).map((t) => ({ name: figmaName(t), type: figmaType(t), description: t.description, values: { Light: figmaValue(t, t.value), Dark: figmaValue(t, darkByName.get(t.name).value) } })) },
    { name: 'Layout', modes: ['Mobile', 'Tablet', 'Desktop'], variables: semanticBase.filter(exportable).map((t) => ({ name: figmaName(t), type: figmaType(t), description: t.description, values: t.modes ? { Mobile: figmaValue(t, t.modes.mobile), Tablet: figmaValue(t, t.modes.tablet), Desktop: figmaValue(t, t.modes.desktop) } : { Mobile: figmaValue(t, t.value), Tablet: figmaValue(t, t.value), Desktop: figmaValue(t, t.value) } })) },
    { name: 'Component', modes: ['Value'], variables: components.filter(exportable).map((t) => ({ name: figmaName(t), type: figmaType(t), description: t.description, values: { Value: figmaValue(t, t.value) } })) },
  ],
};

const resolvedFlat = Object.fromEntries(records.map((r) => [r.name, r.modes ? r.modes : r.resolved.light === r.resolved.dark ? r.resolved.light : r.resolved]));

mkdirSync(join(root, 'src/tokens/generated'), { recursive: true });
mkdirSync(join(tokenDir, 'build'), { recursive: true });
writeFileSync(join(root, 'src/tokens/generated/tokens.css'), css);
writeFileSync(join(root, 'src/tokens/generated/tokens.ts'), ts);
writeFileSync(join(tokenDir, 'build/figma-variables.json'), JSON.stringify(figma, null, 2));
writeFileSync(join(tokenDir, 'build/tokens.resolved.json'), JSON.stringify(resolvedFlat, null, 2));

console.log(
  `✔ Tokens built: ${primitives.length} primitive, ${semanticBase.length + semanticLight.length} semantic (${semanticLight.length} themed x2), ${components.length} component.`,
);
