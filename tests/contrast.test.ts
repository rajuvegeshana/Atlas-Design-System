import { describe, expect, it } from 'vitest';
import { tokens } from '@/tokens/generated/tokens';
import { contrast } from '@/utilities/color';

/** Resolved colour of a token in a theme. Fails loudly if a token is renamed. */
const color = (name: string, theme: 'light' | 'dark') => {
  const t = tokens.find((x) => x.name === name);
  if (!t) throw new Error(`Unknown token ${name}`);
  return String(t.resolved[theme]);
};

type Pair = [fg: string, bg: string, min: number];
const TEXT = 4.5;
const UI = 3;

const pairs: Pair[] = [
  // Body text on every surface it is used on
  ...['primary', 'secondary', 'tertiary'].flatMap((s) => [
    ['color.text.primary', `color.background.${s}`, TEXT] as Pair,
    ['color.text.secondary', `color.background.${s}`, TEXT] as Pair,
  ]),
  ['color.text.tertiary', 'color.background.primary', TEXT],
  ['color.text.link', 'color.background.primary', TEXT],
  ['color.text.link', 'color.background.secondary', TEXT],
  ['color.text.inverse', 'color.background.inverse', TEXT],
  ['color.text.selected', 'color.background.selected', TEXT],
  // Actions (default, hover, active)
  ...['default', 'hover', 'active'].flatMap((s) => [
    ['color.text.on-action', `color.action.primary.${s}`, TEXT] as Pair,
    ['color.text.on-action', `color.action.destructive.${s}`, TEXT] as Pair,
    ['color.action.secondary.text', `color.action.secondary.${s}`, TEXT] as Pair,
    ['color.text.primary', `color.action.neutral.${s}`, TEXT] as Pair,
  ]),
  // Feedback text on its subtle surface, and on-solid text on solid fills
  ...['success', 'error', 'warning', 'info'].flatMap((f) => [
    [`color.feedback.${f}.text`, `color.feedback.${f}.background`, TEXT] as Pair,
    [`color.feedback.${f}.on-solid`, `color.feedback.${f}.solid`, TEXT] as Pair,
    [`color.feedback.${f}.icon`, `color.feedback.${f}.background`, UI] as Pair,
  ]),
  // Non-text contrast: control boundaries and focus indicator (WCAG 1.4.11, 2.4.11)
  ['color.border.strong', 'color.background.primary', UI],
  ['color.border.error', 'color.background.primary', UI],
  ['color.border.selected', 'color.background.primary', UI],
  ['color.action.primary.default', 'color.background.primary', UI],
  ...['primary', 'secondary', 'tertiary', 'elevated'].map((s) => ['color.border.focus', `color.background.${s}`, UI] as Pair),
];

describe.each(['light', 'dark'] as const)('colour contrast, %s theme', (theme) => {
  it.each(pairs)('%s on %s meets %s:1', (fg, bg, min) => {
    const ratio = contrast(color(fg, theme), color(bg, theme));
    expect(ratio, `${fg} on ${bg} = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(min);
  });
});

describe('contrast helper', () => {
  it('matches known reference values', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
    expect(contrast('#767676', '#FFFFFF')).toBeCloseTo(4.54, 1);
  });
  it('composites translucent foregrounds over the background', () => {
    expect(contrast('#00000000', '#FFFFFF')).toBeCloseTo(1, 5);
  });
});
