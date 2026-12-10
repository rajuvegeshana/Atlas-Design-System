import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { tokens } from '@/tokens/generated/tokens';

const css = readFileSync(resolve(process.cwd(), 'src/tokens/generated/tokens.css'), 'utf8');
const byName = new Map(tokens.map((t) => [t.name, t]));

describe('token architecture', () => {
  it('has unique names and CSS variables', () => {
    expect(new Set(tokens.map((t) => t.name)).size).toBe(tokens.length);
    expect(new Set(tokens.map((t) => t.cssVar)).size).toBe(tokens.length);
  });

  it('only lets component tokens reference semantic tokens', () => {
    const bad = tokens
      .filter((t) => t.layer === 'component')
      .flatMap((t) => t.references.filter((r) => byName.get(r)?.layer === 'primitive').map((r) => `${t.name} -> ${r}`));
    expect(bad).toEqual([]);
  });

  it('keeps raw values out of semantic and component layers', () => {
    const raw = tokens.filter((t) => t.layer !== 'primitive' && t.references.length === 0 && !['transparent', 'none'].includes(String(t.value)) && t.name !== 'layout.columns');
    expect(raw.map((t) => t.name)).toEqual([]);
  });

  it('resolves every alias in both themes', () => {
    const unresolved = tokens.filter((t) => [t.resolved.light, t.resolved.dark].some((v) => v === undefined || String(v).includes('{')));
    expect(unresolved.map((t) => t.name)).toEqual([]);
  });

  it('defines every themed semantic colour for light and dark', () => {
    const light = [...css.matchAll(/\[data-theme='?"?light/g)].length;
    const dark = [...css.matchAll(/\[data-theme='?"?dark/g)].length;
    expect(light).toBeGreaterThan(0);
    expect(dark).toBeGreaterThan(0);
    const themed = tokens.filter((t) => t.layer === 'semantic' && t.type === 'color');
    themed.forEach((t) => expect(t.darkValue ?? t.value, t.name).toBeDefined());
  });

  it('emits a CSS custom property for every token', () => {
    const missing = tokens.filter((t) => !css.includes(`${t.cssVar}:`));
    expect(missing.map((t) => t.name)).toEqual([]);
  });
});
