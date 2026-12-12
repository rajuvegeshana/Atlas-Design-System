# Atlas Design System

An enterprise design system: tokens, an accessible React component library, a documentation portal, Storybook and a generated Figma library. All of them come from one token source and one component registry.

> Portfolio project. Adoption figures, owners, proposals and changelog dates in the dashboard and governance pages are **demonstration data** and are labelled as such in the UI. Counts such as components, tokens and variants are computed from source.

## What is in the box

| Area | What it contains | Where |
| --- | --- | --- |
| Tokens | 523 tokens in three layers (177 primitive → 185 semantic → 161 component), light and dark themes, mobile, tablet and desktop modes, reduced motion. Source format is W3C DTCG JSON. | `tokens/`, `scripts/build-tokens.mjs` |
| Components | 42 React + TypeScript components in 6 categories (actions, forms, data display, feedback, navigation, layout). Plain CSS that uses only `--atlas-*` variables. | `src/components/` |
| Docs portal | Foundations, token explorer, interactive playground for every component, patterns, accessibility, governance, management dashboard, AI-ops workflows and the Figma mapping. | `src/app/` (`npm run dev`) |
| Storybook | 110 stories and 45 docs pages generated from the component registry, with a11y and interactions addons and a theme toolbar. | `src/stories/` (`npm run storybook`) |
| Figma library | 493 variables in 4 collections, 12 text styles, 8 effect styles, 3 layout grid styles, 64 icons and 47 component sets (532 variants) plus 8 single components, covering all 42 components, all bound to variables. Also 5 responsive page templates, and 105 Code Connect templates (validated, not yet published: that needs an Organization plan). | [Figma file](https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx), `docs/FIGMA_GUIDE.md` |
| Quality gates | Token build rules, a token audit, a hardcoded-style lint, typecheck, ESLint with jsx-a11y, 173 unit and interaction tests including axe, and a Playwright browser smoke test. | `scripts/`, `tests/` |

## Getting started

```sh
npm install
npm run dev              # docs portal on http://localhost:5173
npm run storybook        # Storybook on http://localhost:6006
```

Using a component:

```tsx
import '@/themes/base.css';            // tokens + reset + focus ring
import { Button, ThemeProvider } from '@/components';

<ThemeProvider>
  <Button variant="primary" leadingIcon={<Save />}>Save changes</Button>
</ThemeProvider>
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run tokens` | Builds CSS variables, TS metadata, the Figma variables JSON and resolved JSON from `tokens/`. Fails on layer violations, missing theme values, duplicate names or unresolved aliases. |
| `npm run lint:tokens` | Fails on undefined `--atlas-*` references in source or on duplicate token names. Warns on unused tokens and duplicate primitive values. |
| `npm run lint:styles` | Fails on raw colours, lengths or durations in component and app CSS. Exceptions need `/* atlas-allow: reason */`. |
| `npm run typecheck` / `npm run lint` | TypeScript strict mode, then ESLint (typescript-eslint, react-hooks, jsx-a11y). |
| `npm test` | Vitest: contrast, token architecture, component keyboard and ARIA behaviour, axe on all 42 components, AI-ops helpers. |
| `npm run e2e` | Playwright smoke test against the production build: every route at 375, 768 and 1280px, plus keyboard, theme and drawer checks. Run `npm run build` first. Set `CHROME_PATH` to use a system Chrome. |
| `npm run build` / `npm run build-storybook` | Production builds of the portal and Storybook. |
| `npm run stories` | Regenerates the component stories from the registry. |
| `npm run qa` | Runs everything above in order. |

## QA results (last run)

| Check | Result |
| --- | --- |
| Token build | Pass: 177 primitive, 185 semantic (75 themed × 2), 161 component |
| Token audit | Pass: 0 errors, 12 warnings (unused semantic tokens kept for completeness) |
| Hardcoded-style lint | Pass: 46 CSS files, 0 raw values (4 documented visually-hidden exceptions) |
| Typecheck | Pass |
| ESLint | Pass, 0 problems |
| Unit and interaction tests | Pass: 173 tests in 8 files |
| Production build | Pass |
| Browser smoke test | Pass: 70 routes × 3 viewports, keyboard, theme, drawer |
| Storybook build | Pass: 110 stories, 45 docs pages |

What was **not** tested: screen readers (VoiceOver, NVDA, TalkBack), testing with disabled users, Safari and Firefox, and Storybook play functions in CI. See `docs/ACCESSIBILITY.md`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md): layers, folder structure, component tiers and key decisions
- [Tokens](docs/TOKENS.md): the three-layer model, naming, modes and build rules
- [Figma guide](docs/FIGMA_GUIDE.md): what exists in the Figma file and how it maps to code
- [Design rationale](docs/DESIGN_RATIONALE.md): why this colour palette, typography and icon set
- [Accessibility](docs/ACCESSIBILITY.md): approach, what was tested and known gaps
- [Governance](docs/GOVERNANCE.md): contribution, versioning, deprecation and release
- [Interview guide](docs/INTERVIEW_GUIDE.md): talking points and likely questions

## Tech stack

React 18, TypeScript 5 (strict), Vite 6, Storybook 8, Vitest and Testing Library, axe-core, Playwright, ESLint 9 with jsx-a11y, and Lucide icons. There is no CSS framework: styles are plain CSS using custom properties and BEM-style `atlas-` class names.
