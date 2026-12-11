# Design rationale: colour, typography and icons

Why Atlas looks the way it does. Every contrast ratio here is measured from the token values with the WCAG formula, and the ones that matter are enforced in `tests/contrast.test.ts`.

## Colour

**The principle:** colour carries meaning, so every hue has one job. Nothing is chosen for looks alone.

### Primary: blue.600 `#2944D6`
- **Why blue:** in enterprise software, blue reads as trustworthy and neutral. It also doesn't clash with any status colour (red, green, amber). And it's the hue people with colour-vision deficiencies distinguish most reliably, unlike red or green.
- **Why this blue:** it's a deep blue leaning slightly towards indigo, so it doesn't look like a default browser link or the cyan used for "info".
- **Contrast:** white text on it is **7.26:1**, above the AAA bar of 7:1 and well above the AA requirement of 4.5:1. That leaves room for hover and pressed states to go darker without failing.

### Neutrals: cool grey, 16 steps
- The greys have a slight blue undertone, so they sit quietly next to the primary blue instead of looking muddy.
- There are in-between steps, **450** and **850**, because the standard steps didn't hit the contrast targets:
  - gray.450 `#7C8695` is the border of form controls at **3.68:1** on white, which passes the 3:1 rule for UI components.
  - The default divider (gray.200, 1.32:1) is deliberately soft because it's decorative.
- Text hierarchy:
  - Primary text is gray.900 at **17.1:1**.
  - Secondary text is gray.600 at **6.78:1**.
  - Tertiary text is gray.500 at **5.16:1**.
  - All three pass AA, so "lighter" text is never "unreadable" text.

### Status colours: each paired with an icon
| Role | Hue | Why |
| --- | --- | --- |
| Success | Green | Universal "done" signal. Solid green.600 is 5.6:1 with white text. |
| Warning | Amber | Yellow-orange reads as caution. Amber is naturally light, so solid amber uses **dark text** (8.09:1), and warning text uses amber.800 (8.05:1 on its tint). White on amber would fail. |
| Danger | Red | red.600 `#BD2A20` gives 5.97:1 with white. red.500 looked brighter but only reached **4.46:1**, which fails AA, so it was rejected. |
| Info | Cyan | Deliberately **not** blue, so an info message never looks like a clickable button. |

- **Colour is never the only signal.** Every status also has an icon (check, triangle, x, i) and text, for colour-blind users and grayscale printing.
- **Tinted alerts** use a 50-step background with a 700/800 text colour. All four pass at about **7:1 or better**.

### Dark mode is a designed theme, not an inversion
- **Background:** gray.900 `#171C23`, not pure black. Pure black with white text causes halation (glowing edges) and makes elevation impossible to show.
- **Primary:** shifts to blue.500 for buttons (white text **5.29:1**). Links shift to blue.300 (**7.47:1** on the dark background). The blue.600 used in light mode would be too dark to read on a dark background.
- **Destructive:** stays red.600 in both themes, because red.500 fails with white text.
- **The mechanism:** only the semantic layer changes between themes. Components don't know which theme they're in.

### Scale naming (50–950)
- **Why this numbering:** developers already know it from Tailwind and Radix. The number also tells you lightness at a glance, so 600 is always darker than 500 in every hue.

## Typography

### Inter, a variable font
- **Built for screens:** a tall x-height keeps it readable at 12–14px, the sizes dense enterprise tables and forms actually use.
- **Clear characters:** Atlas switches on stylistic features so similar-looking characters stay distinct: `cv11` (single-storey a) and `ss01` (open digits). That matters for data such as IDs and amounts.
- **Tabular numbers:** figures can line up in columns, which tables and dashboards need.
- **Variable font:** one file covers weights 400–700, so it's faster than loading four separate fonts.
- **Free and open source (OFL):** no licence cost per product or per seat.
- **Fallback stack:** system-ui and Segoe UI, so the page never shows invisible text while the font loads.

### Monospace
- **Code:** uses the operating system's own monospace font (SF Mono, Consolas, Menlo), so there's no extra download.
- **Figma:** Roboto Mono is the stand-in.

### Scale and rhythm
- **Sizes:** 12, 14, 16, 18, 20, 24, 30, 36, 48. Small steps at the low end where UI text lives, bigger jumps for headings. A strict mathematical ratio gives awkward sizes like 13.33px, so the scale is hand-tuned to whole pixels.
- **Line heights:** on a **4px grid** for all UI text (16, 20, 24, 28, 32), so text lines up with the 4px spacing system. The one exception is a large heading at 38px.
- **Four weights only:** 400 regular, 500 medium, 600 semibold, 700 bold. Fewer weights means a clearer hierarchy and less to load.
- **Letter spacing:** tighter on large headings (−0.02em) because big text looks loose. Wider on the small uppercase overline (+0.04em) for legibility.
- **Responsive type:** large headings step down on mobile (Display goes 48 → 36 → 30px) through the Layout variables (Mobile / Tablet / Desktop modes in Figma, media queries in code).
- **14px body text:** this is dense enterprise UI, so default body text is 14px. On touch devices, inputs bump to 16px so iOS Safari doesn't zoom in when you tap a field.
- **12 text styles in Figma:** they're named by role (Heading/MD, Body/SM, Label/MD), not by size, so a scale change never means renaming.

## Icons: Lucide

- **Consistent style:** every icon is drawn on a 24×24 grid with a 2px stroke, rounded caps and joins. Mixing icon sets is the most common way products start to look inconsistent.
- **Outline style:** it matches Inter's open, even-weight letterforms, so icons and text feel like one family. Filled icons read heavier than the text next to them.
- **Coverage:** 1,500+ icons, so teams don't go hunting for a different set.
- **Open source:** ISC licence, free for commercial use.
- **Works the same in code and Figma:** in React it's `lucide-react`, which only ships the icons you import. In Figma the same SVGs are components, and the Button's icon slot is an instance swap limited to that library.
- **Sizes tied to tokens:** 16 / 18 / 20px icons inside small / medium / large controls (the `control/icon` tokens), so a small button always gets a 16px icon.
- **Accessibility rule:** decorative icons are hidden from screen readers. Icon-only buttons must have a label, and the IconButton component requires one in its props.

## Changing the brand

These are defaults, not a lock-in. Because of the three token layers, a brand can swap the primitives (a different blue, a different font) without touching any component. Re-run `npm test` afterwards: the contrast tests will flag any new pair that fails.
