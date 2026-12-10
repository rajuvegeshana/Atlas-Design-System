# Architecture

## One source, several outputs

```
tokens/*.json  (W3C DTCG)                 src/documentation/registry/*.tsx
      │  scripts/build-tokens.mjs                    │  (one ComponentDoc per component)
      ├─► src/tokens/generated/tokens.css   ──┐      ├─► Docs portal: playground, dashboard, Figma mapping, a11y table
      ├─► src/tokens/generated/tokens.ts    ──┼──►   ├─► Storybook (scripts/generate-stories.mjs)
      ├─► tokens/build/figma-variables.json ──┘      ├─► AI-ops audits (documentation, naming, design/code drift)
      └─► tokens/build/tokens.resolved.json          └─► axe test over every component
                       │
                       └─► Figma variables (generated through the Figma MCP integration)
```

The design decision behind this layout: **drift is designed out, not policed.** The portal playground, Storybook stories, the Figma property tables and the accessibility tests all read the same registry entry. A component cannot appear in one place and be missing from another.

## Folder structure

```
tokens/               primitives/ semantic/ component/  (source of truth)
scripts/              build-tokens, audit-tokens, check-hardcoded-styles, generate-stories
src/
  tokens/generated/   build output (do not edit)
  themes/             base.css (reset, focus ring, type classes), ThemeProvider
  utilities/          cx, shared prop unions (types.ts), focusable, composeRefs, contrast
  hooks/              useControllableState, useFocusTrap, useDismiss, useRovingFocus, useMediaQuery…
  components/         actions/ forms/ data-display/ feedback/ navigation/ layout/
                      each: Name.tsx + Name.css + index.ts
  documentation/      registry (ComponentDoc per component), ai-ops, figma
  governance/         changelog, proposals, owners (demonstration data)
  app/                docs portal (router, shell, docs-ui, pages)
  stories/            Storybook: helpers, generated component stories, hand-written stories, MDX
tests/                unit, interaction, axe, contrast, token tests; e2e/smoke.mjs
figma/                build ledger: node and collection IDs in the Figma file
```

## Component tiers

| Tier | Rule | Examples |
| --- | --- | --- |
| Primitive | Renders one semantic element and owns its tokens. No other Atlas components inside. | Button, Badge, Checkbox, Spinner, Divider |
| Composite | Composes primitives and adds behaviour. | IconButton, SplitButton, TextInput (FormField + input), Table (Checkbox + Spinner), Modal (Overlay + IconButton) |
| Pattern | A documented arrangement of composites for a recurring problem, sometimes shipped as a component. | ConfirmationDialog, EmptyState, NavigationMenu, form validation pattern |
| Page level | Templates in the docs portal: dashboard, settings and list pages. Not exported. | `src/app/pages/*` |

Internal primitives that are not exported keep complex behaviour in one place. `Overlay` provides the portal, focus trap, inert background, scroll lock and Escape handling for Modal, Dialog, ConfirmationDialog and Drawer.

## Key decisions

| Decision | Why | Trade-off |
| --- | --- | --- |
| Plain CSS + custom properties, no CSS-in-JS or Tailwind | Tokens resolve at runtime, so a nested `data-theme` re-themes a subtree with no JS. Zero runtime cost. CSS is portable to non-React stacks. | No type-checking of class names. A style lint script replaces it. |
| Component tokens emitted under `:root, [data-theme]` | Component tokens alias semantic tokens. Re-declaring them on themed subtrees makes `var()` chains re-resolve inside a dark section. | Slightly larger CSS. |
| Private custom properties per variant (`--_bg`, `--_fg`) | A variant only remaps tokens. State rules (hover, disabled) are written once. | Unfamiliar to some engineers; documented in CSS comments. |
| Native elements first (`<button>`, `<select>`, `<input type="date">`) | Free keyboard, form and screen-reader support, and mobile pickers. | Less visual control for Select and DateInput. Documented in "when not to use". |
| Controlled + uncontrolled via `useControllableState` | One predictable API for every stateful component. | Small hook overhead. |
| Shared prop unions (`Size`, `Tone`, `FeedbackTone`) | Same words in every component and in Figma variant values. | Adding a size is a system-wide decision, which is intended. |
| Registry-driven docs and stories | Documentation cannot drift from the playground or stories. | Registry entries are long; they are typed so gaps fail the build. |
| Hash router, no router dependency | The portal deploys as static files anywhere (`base: './'`). | URLs contain `#`. |

## Theming and modes

- `data-theme="light" | "dark"` on `<html>` is set before first paint by an inline script that reads `localStorage['atlas-theme']`, falling back to `prefers-color-scheme`. `ThemeProvider` keeps it in sync.
- Responsive tokens (page margin, gutter, section gap, display type) change at the md and lg breakpoints through media queries. Figma mirrors these as Layout modes (Mobile, Tablet, Desktop).
- `prefers-reduced-motion` maps motion durations to 0, except `motion.duration.loop` (spinners), which slows rather than stops so loading stays perceivable.

## Testing layers

1. **Build-time rules** (token build, token audit, style lint) stop bad values from being merged.
2. **Unit and interaction tests** (jsdom) cover keyboard models, ARIA wiring and axe structure rules.
3. **Token contrast tests** check contrast on resolved values, which jsdom cannot measure from rendered pixels.
4. **Browser smoke test** (Chromium) covers layout overflow, real focus behaviour and theme switching. It caught a focus-restore bug, caused by `inert`, that jsdom could not see.
