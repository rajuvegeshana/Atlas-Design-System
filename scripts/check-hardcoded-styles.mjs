#!/usr/bin/env node
/**
 * Fails when component or app CSS contains raw design values instead of tokens.
 *  - colour literals: #hex, rgb()/rgba()/hsl()/hsla(), named colours other than transparent/currentColor/inherit
 *  - px / rem / em lengths other than 0 (media-query conditions are allowed: custom properties cannot be used there)
 *  - raw durations (ms / s)
 * Also warns when components reach past semantic tokens into primitives (e.g. --atlas-color-blue-600).
 * Exceptions must be explicit: append `/* atlas-allow: reason *\/` on the same line.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const targets = ['src/components', 'src/app', 'src/themes'];
const files = [];
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.css') && !p.includes('/generated/')) files.push(p);
  }
};
targets.forEach((t) => walk(join(root, t)));

const NAMED = /(?<![-\w])(white|black|red|blue|green|gray|grey|orange|yellow|purple|pink)(?![-\w])/i;
const rules = [
  { id: 'color-hex', re: /#[0-9a-f]{3,8}\b/i },
  { id: 'color-fn', re: /\b(rgba?|hsla?)\(/i },
  { id: 'color-named', re: NAMED },
  { id: 'length', re: /(?<![\w-])(-?\d*\.?\d+)(px|rem|em)\b/ },
  { id: 'duration', re: /(?<![\w-])\d*\.?\d+m?s\b/ },
];
const PRIMITIVE = /--atlas-(color-(gray|blue|green|red|amber|cyan|alpha|white|black)|spacing-|size-|font-size-|radius-(none|small|medium|large|xlarge|2xlarge|full)\b)/;

const errors = [];
const warnings = [];
for (const file of files) {
  const rel = relative(root, file);
  const lines = readFileSync(file, 'utf8').split('\n');
  let inComment = false;
  lines.forEach((raw, i) => {
    let line = raw;
    // strip comments (single and multi-line)
    if (inComment) { const end = line.indexOf('*/'); if (end === -1) return; line = line.slice(end + 2); inComment = false; }
    line = line.replace(/\/\*.*?\*\//g, '');
    const start = line.indexOf('/*'); if (start !== -1) { line = line.slice(0, start); inComment = true; }
    if (raw.includes('atlas-allow:')) return;
    if (/^\s*@media|^\s*@container|^\s*@supports/.test(line)) return;
    if (/^\s*@import/.test(line)) return;
    const value = line.includes(':') ? line.slice(line.indexOf(':') + 1) : line;
    if (/^\s*--_[\w-]+\s*:/.test(line) === false && /^\s*[.\w#[:&>*-]/.test(line) && !line.includes(':')) return; // selector-only line
    for (const r of rules) {
      const m = value.match(r.re);
      if (!m) continue;
      if (r.id === 'length' && Number(m[1]) === 0) continue;
      if (r.id === 'color-named' && /forced-colors|ButtonText|Canvas|Highlight/.test(raw)) continue;
      errors.push(`${rel}:${i + 1}  ${r.id}  ${raw.trim()}`);
    }
    if (rel.startsWith('src/components') && PRIMITIVE.test(line)) warnings.push(`${rel}:${i + 1}  primitive-token  ${raw.trim()}`);
  });
}
warnings.forEach((w) => console.warn(`warn  ${w}`));
if (errors.length) {
  errors.forEach((e) => console.error(`error ${e}`));
  console.error(`\n✖ ${errors.length} hardcoded value(s) in ${files.length} CSS files. Use a token, or add /* atlas-allow: reason */.`);
  process.exit(1);
}
console.log(`✔ No hardcoded colours, lengths or durations in ${files.length} CSS files (${warnings.length} primitive-token warning(s)).`);
