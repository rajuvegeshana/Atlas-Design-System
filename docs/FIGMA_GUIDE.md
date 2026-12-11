# Figma guide

**File:** [Atlas Design System](https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx)

The file was generated through the Figma MCP integration (Plugin API scripts) from `tokens/build/figma-variables.json` and the component registry. It was not drawn by hand. Node and collection IDs are recorded in `figma/figma-build-ledger.json`.

## What exists (verified by screenshots during the build)

| Asset | Count | Notes |
| --- | --- | --- |
| Variable collections | 4 | Primitives (Value), Semantic (Light, Dark), Layout (Mobile, Tablet, Desktop), Component (Value) |
| Variables | 493 | 165 + 70 + 102 + 156. Every Semantic, Layout and Component variable is an alias, except six transparent button values and the Layout column counts. Every variable has explicit scopes and WEB code syntax `var(--atlas-…)` |
| Text styles | 12 | Display, Heading XL to SM, Body LG to SM, Label MD and SM, Overline, Code. Font size and line height are bound to Layout variables, so Display and Heading XL respond to Layout modes |
| Effect styles | 8 | Elevation/Light/1–4 and Elevation/Dark/1–4. Figma effect styles cannot switch by mode, so there are two sets |
| Icon components | 64 | Lucide glyphs (the same icon set as code), 24px grid, 2px stroke bound to `color/icon/primary`. Covers every icon the components use plus common product actions |
| Layout grid styles | 3 | Grid/Mobile (4 columns, 16px margin, 16px gutter), Grid/Tablet (8, 24, 20), Grid/Desktop (12, 32, 24). Values match `layout/page-margin` and `layout/gutter` in each Layout mode; grid styles cannot read variable modes, so the numbers are written into the style |
| Component sets | 47 | 532 variants, plus 8 single components (Menu, Section header, slots and small parts). All 42 React components have a Figma counterpart. Largest sets: Button (90), Icon Button (72), Badge (36), Table / Cell (20), Progress (16), Tab (16) |
| Pages | 18 | Cover, Foundations (colour in Light and Dark, type ramp, spacing, elevation), Icons, then one page per component family, ending with Layout and Menu |

### What is built, by family

| Family | Components (variants) |
| --- | --- |
| Actions | Button (90), Icon Button (72), Link (6), Split Button (12), Button Group (12), Menu (single component, built from 6 Menu / Item variants, a Separator and a Group label) |
| Forms | Text Input (15), Select (15), Textarea (15), Search Input (15), Date Input (15), Form Field (2, with a swappable Form Field / Slot), Checkbox (12), Radio (8), Switch (6) |
| Feedback | Alert (8), Toast (4), Tooltip (4), Progress (16), Skeleton (5), Notification (2), Empty State (6) |
| Overlays | Modal (3, with a Content slot), Dialog (5), Confirmation Dialog (4), Drawer (6) |
| Data display | Badge (36), Avatar (10), Card (6), Divider (3), Table (6, built from Header Cell 8 and Cell 20), Data List (2, built from Data List / Row 2) |
| Navigation | Tabs (2, from a 16-variant Tab set), Breadcrumb (8), Pagination (2, from 10 Pagination / Item variants), Sidebar Navigation (2, from 8 Sidebar / Item variants and a Section title), Navigation Menu (3, from 6 Nav / Link variants and a Nav / Panel) |
| Layout | Layout / Container (4), Stack (reference) (10, documents gap tokens; use plain auto layout in product files), Section header (single component), Panel (4), Grid (the three grid styles above) |

**Not built yet:** page templates and Code Connect mappings. Where a Figma set differs from the React API (for example, a title that is edited on the instance rather than through a text property), the difference is written in the registry and on the component's Figma tab in the portal.

## Collections and scopes

| Collection | Scopes rule |
| --- | --- |
| Primitives | No scopes. Hidden from every picker, so designers cannot bypass semantics. |
| Semantic colour | `text/*` → Text fill. `border/*` → Stroke. `icon/*` → Shape fill and stroke. Everything else → Frame and shape fill. |
| Layout | `space/*`, padding and gap → Gap. `radius/*` → Corner radius. Control, width and indicator sizes → Width and height. `border/width` → Stroke weight. Typography → Font size, line height and weight. Layers and columns → none. |
| Component | Same rules by suffix (`-text`, `border`, `radius`, `padding`, `height`…). |

## How components mirror React

| Figma | React |
| --- | --- |
| Component set name, Title Case (`Text Input`) | Component (`TextInput`) |
| Variant property values (`Primary`) | Union prop values (`"primary"`) |
| `State = Hover / Pressed / Focus` | CSS `:hover`, `:active`, `:focus-visible` (design-only) |
| `State = Disabled`, `State = Error` | `disabled`, `error` props |
| Boolean property (`Leading icon`) | Presence of an optional prop (`leadingIcon`) |
| Instance swap (`Leading icon glyph`, preferred values: Icon/*) | `leadingIcon={<Icon />}` |
| Text property (`Label`) | `children` or a string prop |
| Fill container on the instance | `fullWidth` |

Example: Button is `Variant (6) × Size (3) × State (5)` with Label, Leading icon and glyph, Trailing icon and glyph, and Loading. Fills, text colours, padding, gap, height, radius, stroke and icon size are bound to `Component / button/*` variables. Those alias `Semantic` and `Layout`, which alias `Primitives`. A Button frame set to the Dark mode re-resolves the whole chain. The Button page includes a Light vs Dark frame that shows this.

## Keeping Figma in sync

1. `npm run tokens` regenerates `tokens/build/figma-variables.json`.
2. Re-run the variable generator. It is idempotent: it matches variables by name, updates values, aliases, scopes and code syntax, and creates any missing ones. Deletions are reviewed by hand, because a deleted variable detaches bindings.
3. Publish the library with the same version as the npm package (one version for code, tokens and Figma).

## Next steps

- Build the remaining component sets in dependency order: Icon Button → Tabs → Menu → Modal → Table.
- Add Code Connect for the 9 built sets. The registry's property mapping is the input it needs.
- Add layout grid styles (Grid/Mobile 4, Tablet 8, Desktop 12) and page templates bound to Layout variables.

## Build notes (Plugin API lessons)

Things that tripped up the generated build, recorded so the next sets go faster:

- **Focus rings:** a drop-shadow ring does not render on a layer with a transparent fill (Ghost buttons, links). Ghost focus variants use a `color/background/primary` fill; links and tabs use a 2px stroke bound to `color/border/focus` and `focus/ring/width`.
- **Per-variant type inside one text property:** setting a different text style or decoration on one variant's text layer propagates to every layer bound to the same text property. Vary type per variant by binding font weight, size and line height to Layout typography variables instead.
- **Calls are atomic:** if any line of a `use_figma` script throws, nothing from that call is kept, including pages it created. Build one page per call and re-run it whole after a fix.
- **Alias values:** `valuesByMode` on a Component or Layout variable returns a `VARIABLE_ALIAS` object, not a number. Resolve the alias chain before using a token value in `resize()` or a grid style.
- **Exposed instances:** `isExposedInstance` can only be set after the instance is inside a component. It is how nested Buttons (Split Button action, Dialog actions, Panel footer) keep their own Label property visible on the parent.
- **Cloning variants into a new set** (Icon Button from Button, Select/Textarea/Search Input from Text Input) drops the component properties, because they belong to the source set. The generator recreates them and rebinds layer references by walking the source and clone in parallel.
