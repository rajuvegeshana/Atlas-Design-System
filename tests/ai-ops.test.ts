import { describe, expect, it } from 'vitest';
import { registry } from '@/documentation/registry';
import { auditComponents, changeSummary, compareSemver, designCodeConsistency, findDuplicates, generateDocMarkdown, similarity, suggestTokens } from '@/documentation/ai-ops';

describe('AI-ops helpers (deterministic, rule-based)', () => {
  it('generates markdown docs from the registry', () => {
    const md = generateDocMarkdown(registry.find((d) => d.id === 'button')!);
    expect(md).toContain('# Button');
    expect(md).toContain('Figma');
  });

  it('suggests an exact token for a raw colour value', () => {
    const r = suggestTokens('#2944D6', 'background');
    expect(r.exact.map((t) => t.name)).toContain('color.blue.600');
    expect(r.semantic.length).toBeGreaterThan(0);
  });

  it('orders semantic versions numerically', () => {
    expect(compareSemver('1.10.0', '1.9.3')).toBeGreaterThan(0);
    expect(compareSemver('1.4.0', '1.4.0')).toBe(0);
  });

  it('scores similarity between 0 and 1 and finds overlap candidates', () => {
    expect(similarity('modal dialog overlay', 'modal dialog overlay')).toBe(1);
    expect(similarity('button', 'table')).toBeLessThan(0.5);
    const pairs = findDuplicates(registry, 0.3);
    expect(Array.isArray(pairs)).toBe(true);
  });

  it('returns structured audit findings', () => {
    for (const f of [...auditComponents(), ...designCodeConsistency()]) {
      expect(f).toHaveProperty('severity');
      expect(f).toHaveProperty('message');
    }
  });

  it('tailors release notes to the audience', () => {
    expect(changeSummary(undefined, 'designers')).toMatch(/Figma/);
    expect(changeSummary(undefined, 'engineers')).not.toBe(changeSummary(undefined, 'designers'));
  });
});
