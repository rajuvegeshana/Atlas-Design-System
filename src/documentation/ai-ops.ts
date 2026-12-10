/**
 * Rule-based implementations of the AI-assisted design-ops workflows.
 *
 * NO AI MODEL IS CONNECTED. These functions are deterministic heuristics that
 * produce the same artefacts an LLM step would, so the workflow can be
 * demonstrated and tested. Each has a matching prompt template (see
 * promptTemplates) that a team would send to a model in production, with the
 * rule-based output used as grounding context and as a guardrail check.
 */
import { tokens, type TokenRecord } from '@/tokens/generated/tokens';
import { registry, type ComponentDoc } from './registry';
import { changelog } from '@/governance/data';

export interface Finding {
  severity: 'error' | 'warning' | 'info';
  component?: string;
  message: string;
}

// 1. Documentation generation ------------------------------------------------
export function generateDocMarkdown(doc: ComponentDoc): string {
  const props = doc.figma.properties.map((p) => `| ${p.name} | ${p.type} | ${p.values?.join(', ') ?? '—'} | \`${p.reactProp}\` |`).join('\n');
  return `# ${doc.name}

> ${doc.description}

**Status:** ${doc.status} · **Version:** ${doc.version} · **Owner:** ${doc.owner}

## When to use
${doc.whenToUse.map((w) => `- ${w}`).join('\n')}

## When not to use
${doc.whenNotToUse.map((w) => `- ${w}`).join('\n')}

## Do
${doc.dos.map((w) => `- ${w}`).join('\n')}

## Don't
${doc.donts.map((w) => `- ${w}`).join('\n')}

## Accessibility
${doc.accessibility.keyboard.map((k) => `- **${k.keys}**: ${k.action}`).join('\n')}
${doc.accessibility.notes.map((n) => `- ${n}`).join('\n')}

## Figma ↔ React
| Figma property | Type | Values | React prop |
|---|---|---|---|
${props}
`;
}

// 2. Token naming suggestions ---------------------------------------------------
const normalise = (v: string) => v.trim().toUpperCase();
export function suggestTokens(rawValue: string, context: string): { exact: TokenRecord[]; semantic: TokenRecord[]; advice: string } {
  const value = normalise(rawValue);
  const exact = tokens.filter((t) => t.layer === 'primitive' && normalise(String(t.resolved.light)) === value);
  const ctx = context.toLowerCase();
  const words = ctx.split(/[^a-z]+/).filter((w) => w.length > 2);
  const semantic = tokens
    .filter((t) => t.layer === 'semantic' && exact.some((p) => normalise(String(t.resolved.light)) === normalise(String(p.resolved.light))))
    .map((t) => ({ t, score: words.filter((w) => t.name.includes(w) || t.description.toLowerCase().includes(w)).length }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.t);
  let advice: string;
  if (!exact.length) advice = `No primitive equals ${rawValue}. Do not add a one-off value: pick the nearest existing step, or raise a token RFC if a new step is genuinely needed.`;
  else if (!semantic.length) advice = `${rawValue} is primitive ${exact[0].name}, but no semantic role uses it. Use a semantic token that describes the purpose; components must not reference primitives.`;
  else advice = `Use ${semantic[0].name} (${semantic[0].description || 'semantic role'}). It resolves to ${rawValue} in light theme and adapts in dark theme.`;
  return { exact, semantic: semantic.slice(0, 5), advice };
}

// 3. Component audit ------------------------------------------------------------
export function auditComponents(list: ComponentDoc[] = registry): Finding[] {
  const out: Finding[] = [];
  for (const d of list) {
    if (d.dos.length < 2) out.push({ severity: 'warning', component: d.name, message: 'Fewer than two "Do" guidelines.' });
    if (d.donts.length < 1) out.push({ severity: 'warning', component: d.name, message: 'No "Don’t" guidelines.' });
    if (d.accessibility.notes.length === 0) out.push({ severity: 'error', component: d.name, message: 'No accessibility notes.' });
    if (d.meta.docs !== 'complete' && d.status === 'stable') out.push({ severity: 'error', component: d.name, message: 'Stable component with incomplete documentation (violates lifecycle rule).' });
    if (d.meta.a11y !== 'passed' && d.status === 'stable') out.push({ severity: 'error', component: d.name, message: 'Stable component without a passed accessibility review.' });
    if (d.status === 'experimental') out.push({ severity: 'info', component: d.name, message: `Experimental since v${d.version}; review promotion criteria (≥2 adopting teams, currently ${d.meta.adoption}).` });
    for (const prefix of d.tokens) {
      if (!tokens.some((t) => t.name.startsWith(prefix))) out.push({ severity: 'error', component: d.name, message: `Documented token prefix "${prefix}" matches no token.` });
    }
  }
  return out;
}

// 4. Duplicate identification ---------------------------------------------------
function bigrams(s: string) {
  const x = s.toLowerCase().replace(/[^a-z]/g, '');
  return new Set(Array.from({ length: Math.max(0, x.length - 1) }, (_, i) => x.slice(i, i + 2)));
}
export function similarity(a: string, b: string) {
  const A = bigrams(a);
  const B = bigrams(b);
  const inter = [...A].filter((g) => B.has(g)).length;
  return A.size + B.size === 0 ? 0 : (2 * inter) / (A.size + B.size);
}
export function findDuplicates(list: ComponentDoc[] = registry, threshold = 0.5) {
  const pairs: Array<{ a: string; b: string; nameScore: number; propOverlap: number }> = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      const pa = new Set(a.figma.properties.map((p) => p.name.toLowerCase()));
      const pb = new Set(b.figma.properties.map((p) => p.name.toLowerCase()));
      const overlap = [...pa].filter((p) => pb.has(p)).length / Math.max(1, Math.min(pa.size, pb.size));
      const nameScore = similarity(a.name, b.name);
      if (nameScore >= threshold || (overlap >= 0.8 && pa.size >= 3)) pairs.push({ a: a.name, b: b.name, nameScore, propOverlap: overlap });
    }
  }
  return pairs.sort((x, y) => y.nameScore + y.propOverlap - (x.nameScore + x.propOverlap));
}
export function duplicatePrimitiveValues() {
  const groups = new Map<string, string[]>();
  for (const t of tokens.filter((t) => t.layer === 'primitive' && t.type === 'color')) {
    const k = normalise(String(t.resolved.light));
    groups.set(k, [...(groups.get(k) ?? []), t.name]);
  }
  return [...groups.entries()].filter(([, names]) => names.length > 1).map(([value, names]) => ({ value, names }));
}

// 5. Accessibility checklist generation ------------------------------------------
export function a11yChecklist(doc: ComponentDoc): string[] {
  const base = ['Every interactive element is reachable with Tab in a logical order.', 'Focus indicator visible with ≥3:1 contrast in light and dark themes.', 'Text contrast ≥4.5:1 (≥3:1 for large text) in both themes.', 'Works at 200% zoom and 320px width without loss of content.', 'Respects prefers-reduced-motion.'];
  const keyboard = doc.accessibility.keyboard.map((k) => `Keyboard: ${k.keys} → ${k.action}`);
  const byCategory: Record<string, string[]> = {
    Forms: ['Visible label programmatically associated with the control.', 'Errors identified in text, linked via aria-describedby, with aria-invalid.', 'Required state exposed natively (required attribute).'],
    Feedback: ['Status messages announced via an appropriate live region without moving focus (WCAG 4.1.3).', 'Modal surfaces trap focus, restore it on close and close on Escape.'],
    Navigation: ['Landmark with an accessible name.', 'Current location exposed with aria-current.'],
    Actions: ['Accessible name describes the action, not the appearance.', 'Target size ≥24×24px (WCAG 2.5.8).'],
    'Data display': ['Information not conveyed by colour alone.', 'Decorative imagery hidden from assistive tech.'],
    Layout: ['DOM order matches visual order.'],
  };
  return [...base, ...(byCategory[doc.category] ?? []), ...keyboard, 'Tested with VoiceOver + Safari and NVDA + Firefox (manual).'];
}

// 6. Change summaries -------------------------------------------------------------
export function changeSummary(version = changelog[0].version, audience: 'designers' | 'engineers' | 'leadership' = 'engineers') {
  const entry = changelog.find((c) => c.version === version) ?? changelog[0];
  const added = entry.changes.filter((c) => c.kind === 'Added');
  const breaking = entry.changes.filter((c) => c.kind === 'Breaking' || c.kind === 'Removed');
  const deprecated = entry.changes.filter((c) => c.kind === 'Deprecated');
  const fixed = entry.changes.filter((c) => c.kind === 'Fixed');
  if (audience === 'leadership')
    return `Atlas ${entry.version} (${entry.type}) shipped ${entry.date}. ${added.length} additions, ${fixed.length} fixes, ${breaking.length} breaking changes. ${breaking.length ? 'Teams need to plan migration work.' : 'No migration work required.'}`;
  const lines = [`Atlas ${entry.version} — ${entry.summary}`, ''];
  if (breaking.length) lines.push('⚠ Action required:', ...breaking.map((c) => `• ${c.text}`), '');
  if (added.length) lines.push(audience === 'designers' ? 'New in the Figma library and code:' : 'New:', ...added.map((c) => `• ${c.text}`), '');
  if (deprecated.length) lines.push('Deprecated (still works, plan to migrate):', ...deprecated.map((c) => `• ${c.text}`), '');
  if (fixed.length) lines.push('Fixed:', ...fixed.map((c) => `• ${c.text}`));
  if (audience === 'designers') lines.push('', 'Accept the library update in Figma (Assets → Libraries → Updates).');
  return lines.join('\n').trim();
}

// 7. Migration documentation --------------------------------------------------------
export function compareSemver(a: string, b: string) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
  return 0;
}
export function migrationDoc(fromVersion: string, toVersion: string) {
  const relevant = changelog
    .filter((c) => compareSemver(c.version, fromVersion) > 0 && compareSemver(c.version, toVersion) <= 0)
    .sort((a, b) => compareSemver(a.version, b.version));
  const steps = relevant.flatMap((c) => c.changes.filter((x) => ['Breaking', 'Removed', 'Deprecated'].includes(x.kind)).map((x) => ({ version: c.version, ...x })));
  if (!steps.length) return `No breaking changes or deprecations between ${fromVersion} and ${toVersion}.`;
  return [`# Migrating from ${fromVersion} to ${toVersion}`, '', ...steps.map((s, i) => `${i + 1}. **${s.kind}** (introduced in ${s.version}): ${s.text}`), '', 'Run the test suite and `npm run lint:styles` after each step.'].join('\n');
}

// 8. Design-to-code consistency ---------------------------------------------------------
/**
 * Compares each component's Figma VARIANT values with the React playground's
 * select options for the mapped prop. A mismatch means design and code have
 * drifted (e.g. Figma has "Danger" but React has "destructive").
 */
export function designCodeConsistency(list: ComponentDoc[] = registry): Finding[] {
  const out: Finding[] = [];
  for (const d of list) {
    for (const fp of d.figma.properties.filter((p) => p.type === 'VARIANT' && p.values)) {
      const control = d.playground.controls.find((c) => c.type === 'select' && fp.reactProp.split(/[\s/(]/)[0] === c.name);
      if (!control || control.type !== 'select') continue;
      const figmaVals = fp.values!.map((v) => v.toLowerCase().replace(/\s+/g, '-'));
      const codeVals = control.options.map((o) => o.toLowerCase());
      const missingInCode = figmaVals.filter((v) => !codeVals.includes(v));
      const missingInFigma = codeVals.filter((v) => !figmaVals.includes(v) && v !== 'none');
      if (missingInCode.length) out.push({ severity: 'warning', component: d.name, message: `Figma "${fp.name}" has ${missingInCode.join(', ')} with no matching React value for \`${control.name}\`.` });
      if (missingInFigma.length) out.push({ severity: 'warning', component: d.name, message: `React \`${control.name}\` has ${missingInFigma.join(', ')} with no Figma "${fp.name}" variant.` });
      if (!missingInCode.length && !missingInFigma.length) out.push({ severity: 'info', component: d.name, message: `"${fp.name}" ↔ \`${control.name}\` in sync (${codeVals.length} values).` });
    }
  }
  return out;
}

export const promptTemplates: Record<string, string> = {
  docs: `You are a design-system technical writer. Using ONLY the facts in <registry>, write usage documentation for {{component}} with sections: Overview, When to use, When not to use, Do/Don't, Accessibility, Figma↔React mapping. Do not invent props. Flag any gaps as TODO.\n<registry>{{registry_json}}</registry>`,
  naming: `Given the raw value {{value}} used for "{{context}}", and the token list in <tokens>, recommend the best existing SEMANTIC token. If none fits, propose a new semantic name following category.concept.variant.state and justify it. Never recommend a primitive for component use.\n<tokens>{{semantic_tokens}}</tokens>`,
  audit: `Audit these component docs against the Atlas review checklist. Return JSON findings {severity, component, message}. Treat the deterministic findings in <baseline> as ground truth and add only issues they cannot detect (unclear guidance, inconsistent tone, missing edge cases).\n<baseline>{{rule_findings}}</baseline>`,
  duplicates: `Here are two component specs. Decide if they solve the same user problem. Answer: DUPLICATE, OVERLAP (recommend composition), or DISTINCT, with a one-paragraph rationale referencing props and use cases.`,
  a11y: `Generate a WCAG 2.2 AA test checklist for {{component}} ({{wai_pattern}} pattern). Include keyboard, screen reader (VoiceOver/NVDA expected announcements), contrast, target size, reflow and motion checks. Base it on <baseline>.`,
  changes: `Rewrite this changelog for {{audience}}. Lead with required actions, keep each bullet under 20 words, no marketing language.\n<changelog>{{entry}}</changelog>`,
  migration: `Write a migration guide from {{from}} to {{to}} using only the changes in <changelog>. For each change: what changed, why, before/after code, and whether the codemod covers it.`,
  consistency: `Compare the Figma component properties (from the Figma MCP get_design_context / variable defs) with the React prop types. Report mismatched names, values, defaults and missing states. Use <baseline> as the deterministic diff.`,
};
