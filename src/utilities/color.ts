/** WCAG 2.x relative luminance and contrast helpers. Accepts #RRGGBB or #RRGGBBAA (alpha composited over `backdrop`). */
const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16) / 255;

export function toRgb(hex: string, backdrop = '#FFFFFF'): [number, number, number] {
  const h = hex.trim();
  const rgb: [number, number, number] = [channel(h, 1), channel(h, 3), channel(h, 5)];
  if (h.length !== 9) return rgb;
  const a = channel(h, 7);
  const base = toRgb(backdrop);
  return rgb.map((c, i) => c * a + base[i] * (1 - a)) as [number, number, number];
}

export function luminance(hex: string, backdrop?: string) {
  const [r, g, b] = toRgb(hex, backdrop).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Contrast ratio between a foreground and a background colour (1 to 21). */
export function contrast(foreground: string, background: string) {
  const bg = luminance(background);
  const fg = luminance(foreground, background.slice(0, 7));
  return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
}
