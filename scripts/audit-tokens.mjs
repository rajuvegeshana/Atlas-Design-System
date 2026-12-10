#!/usr/bin/env node
/**
 * Token audit (run after `npm run tokens`).
 *  error: CSS references a --atlas-* variable that no token defines (typos, deleted tokens)
 *  error: two tokens share a name (case-insensitive) after flattening
 *  warn : primitives with identical values (candidate duplicates)
 *  warn : semantic/component tokens that nothing references (CSS or other tokens)
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const tokensTs = readFileSync(join(root, 'src/tokens/generated/tokens.ts'), 'utf8');
const entries = JSON.parse(tokensTs.slice(tokensTs.indexOf('= [', tokensTs.indexOf('export const tokens')) + 2, tokensTs.lastIndexOf(']') + 1));
const generatedCss = readFileSync(join(root, 'src/tokens/generated/tokens.css'), 'utf8');

const defined = new Set([...generatedCss.matchAll(/(--atlas-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const tokenRefs = new Set([...generatedCss.matchAll(/var\((--atlas-[a-z0-9-]+)/g)].map((m) => m[1]));

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(css|tsx?)$/.test(p) && !p.includes('/generated/')) files.push(p); });
walk(join(root, 'src'));
if (statSync(join(root, '.storybook'), { throwIfNoEntry: false })) walk(join(root, '.storybook'));

const errors = [];
const used = new Set();
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/(--atlas-[a-z0-9-]+)/g)) {
      const name = m[1];
      used.add(name);
      // Ignore dynamic prefixes built in TS (e.g. `--atlas-${x}`) and documentation strings ending in '-'.
      if (name.endsWith('-') || line.includes('`--atlas-')) continue;
      if (!defined.has(name)) errors.push(`${relative(root, f)}:${i + 1}  undefined variable ${name}`);
    }
  });
}

const lower = new Map();
for (const t of entries) {
  const k = t.name.toLowerCase();
  if (lower.has(k)) errors.push(`duplicate token name ${t.name}`);
  lower.set(k, t);
}

const warnings = [];
const byValue = new Map();
for (const t of entries.filter((t) => t.layer === 'primitive')) {
  const v = JSON.stringify(t.resolved?.light ?? t.value);
  if (!byValue.has(v)) byValue.set(v, []);
  byValue.get(v).push(t.name);
}
for (const [v, names] of byValue) {
  const groups = new Set(names.map((n) => n.split('.')[0] + '.' + n.split('.')[1]));
  // Same value in different scales (size.16 vs spacing.16) is intentional; flag only within one group.
  for (const g of groups) { const inGroup = names.filter((n) => n.startsWith(g + '.')); if (inGroup.length > 1) warnings.push(`duplicate primitive value ${v}: ${inGroup.join(', ')}`); }
}
const cssVar = (n) => '--atlas-' + n.replace(/\./g, '-');
const unused = entries.filter((t) => t.layer !== 'primitive' && !used.has(cssVar(t.name)) && !tokenRefs.has(cssVar(t.name)));
unused.forEach((t) => warnings.push(`unused ${t.layer} token ${t.name}`));

warnings.forEach((w) => console.warn('warn  ' + w));
if (errors.length) { errors.forEach((e) => console.error('error ' + e)); console.error(`\n✖ ${errors.length} token error(s).`); process.exit(1); }
console.log(`✔ Token audit passed: ${entries.length} tokens, ${used.size} variables referenced from source, ${warnings.length} warning(s).`);
