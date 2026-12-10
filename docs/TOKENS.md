# Design tokens

## Three layers

| Layer | Question it answers | Example | Count | May reference |
| --- | --- | --- | --- | --- |
| Primitive | What values exist? | `color.blue.600 = #2944D6`, `spacing.16 = 16px` | 177 | Raw values only |
| Semantic | What is this value for? | `color.action.primary.default → {color.blue.600}` (light) / `{color.blue.500}` (dark) | 185 (75 themed) | Primitives |
| Component | Which value does this part use? | `button.primary.background → {color.action.primary.default}` | 161 | Semantic only |

Components and app CSS use **semantic or component tokens only**. Primitives exist so semantic tokens have a vocabulary. In Figma they have no scopes, so they never appear in property pickers.

## Naming

`{category}.{role}.{variant}.{state}`, written in dot notation in JSON, `--atlas-` kebab case in CSS and slash notation in Figma.

| JSON | CSS | Figma |
| --- | --- | --- |
| `color.text.secondary` | `--atlas-color-text-secondary` | `Semantic / color/text/secondary` |
| `button.medium.padding-inline` | `--atlas-button-medium-padding-inline` | `Component / button/medium/padding-inline` |
| `space.stack.md` | `--atlas-space-stack-md` | `Layout / space/stack/md` |

Rules: lower case. Roles before states (`border.focus`, not `focus.border`). Size scales are t-shirt sizes on semantic tokens and pixel values on primitives (`spacing.16`), so a primitive never lies about its value.

## Modes

| Mode set | Values | How code applies it | How Figma applies it |
| --- | --- | --- | --- |
| Theme | light, dark | `[data-theme='light' \| 'dark']` | Semantic collection modes Light and Dark |
| Layout | mobile, tablet, desktop | media queries at 768px and 1024px | Layout collection modes Mobile, Tablet and Desktop |
| Motion | default, reduced | `@media (prefers-reduced-motion: reduce)` | Not modelled (design-time only) |

## Foundations rationale (short)

- **Colour:** 11 to 14 steps per hue, tuned so step numbers behave the same across hues. 600 is the first step that passes 4.5:1 on white, 50 is a tint, 200 is a border on that tint and 700 to 800 is text on that tint. gray.450 exists only so control borders reach 3:1. In dark mode, destructive stays red.600 because red.500 with white text measured 4.46:1.
- **Spacing:** 4px base with 2px and 6px half-steps for dense UI. Semantic spacing is split into inset (padding), stack (vertical gap) and inline (horizontal gap), because these grow at different rates.
- **Type:** Inter variable. A 12 to 48px scale with line heights on a 4px grid. Display and Heading XL step down on mobile through Layout modes.
- **Radius:** controls 6px, containers 8px, overlays 12px. Larger surfaces get larger radii so nested corners look concentric.
- **Elevation:** five levels expressed as shadows. Dark mode adds a 1px light ring, because shadows are invisible on dark surfaces.
- **Motion:** 100 to 300ms for UI feedback, with standard, enter and exit easings. Reduced motion removes movement but keeps spinners rotating slowly.

## Build rules (`scripts/build-tokens.mjs`)

The build **fails** when:

1. A semantic token references anything other than a primitive, or a component token references anything other than a semantic token.
2. A raw value appears above the primitive layer. The only exceptions are `transparent`, `none` and `layout.columns`.
3. A themed semantic token is missing its light or dark value.
4. Two tokens share a name.
5. An alias cannot be resolved.

`npm run lint:tokens` then fails on any `--atlas-*` reference in source that no token defines, and warns about unused tokens and duplicate primitive values.

## Outputs

| File | Consumer |
| --- | --- |
| `src/tokens/generated/tokens.css` | Components and apps (`var()` chains are preserved, so themes work in subtrees) |
| `src/tokens/generated/tokens.ts` | Docs portal token explorer and tests: name, CSS variable, layer, references, and resolved light and dark values |
| `tokens/build/figma-variables.json` | Figma: 4 collections with modes, aliases written as `{alias: "a/b/c"}` |
| `tokens/build/tokens.resolved.json` | Other platforms or tools that need flat resolved values |

The JSON source follows the W3C DTCG format (`$value`, `$type`, `$description`, `$extensions`), so Style Dictionary or Tokens Studio can read it.

## Changing a token

1. Edit the JSON in `tokens/`.
2. Run `npm run tokens && npm run lint:tokens && npm test`. The contrast tests re-check every text, action and focus pair in both themes.
3. Re-sync Figma variables from `tokens/build/figma-variables.json` (see `docs/FIGMA_GUIDE.md`).
4. Record the change in the changelog. Renaming or removing a token is a major change unless an alias is kept for one minor release.
