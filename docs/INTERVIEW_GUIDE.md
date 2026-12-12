# Interview guide: Senior Design System Designer

How to present Atlas in an interview, what to show, and how to answer the questions it will raise. Every number here is measured from the repo or the Figma file. Adoption figures in the dashboard are demonstration data; say so if asked.

## The 60-second pitch

> "Atlas is an enterprise design system I built end to end: foundations, a three-layer token architecture, 42 accessible React components, a documentation portal, Storybook, and a Figma library generated from the same tokens. The idea running through it is that drift between design and code should be impossible by construction, not caught in review. Tokens are authored once in the W3C format and compiled to CSS, TypeScript and Figma variables. One component registry drives the docs playground, the Storybook stories, the Figma property mapping and the accessibility tests. On top of that there is governance: contribution, versioning, deprecation and a management dashboard. Everything that can be checked automatically is: contrast, token layering, raw values in CSS, keyboard behaviour, axe, and a real-browser smoke test."

## A 10-minute walkthrough

1. **Figma file, Cover → Foundations (2 min).** Show Semantic colour in Light and Dark. The same layers render both themes because the frame pins the collection mode. Open a variable: scopes and `var(--atlas-…)` code syntax.
2. **Button component set (2 min).** 90 variants, Variant × Size × State. Open the properties panel: Label, icon booleans with instance swap limited to the icon library, Loading. Select a fill: `button/primary/background` → `color/action/primary/default` → `blue/600`. Show the Light vs Dark frame.
3. **Docs portal → Button page (2 min).** Change props in the playground and watch the code update. Open the Tokens tab (alias chains) and the Figma tab (property-to-prop table, marked "Built in the Figma library").
4. **Tokens page (1 min).** Explorer, "How changes propagate", build rules.
5. **Dashboard and governance (1.5 min).** Lifecycle counts computed from source, demo data clearly labelled, deprecation of `Card.elevated` with a dev warning.
6. **Quality (1.5 min).** Run `npm run lint:styles` and `npm test` live, or show the README QA table. Tell the inert focus-restore story (below).

## Stories worth telling (STAR format)

**1. Contrast-driven palette decisions.**
S: The dark theme needed a destructive button. T: Keep red recognisable and meet 4.5:1 with white text. A: Measured red.500 with white at 4.46:1, so it fails. Kept red.600 for destructive in both themes, while primary moves to blue.500 in dark (5.29:1). Encoded every pair in `tests/contrast.test.ts` so a palette tweak can't silently regress. R: 88 contrast assertions run on every change.

**2. The bug jsdom couldn't see.**
S: All overlay unit tests passed. T: Verify in a real browser. A: Wrote a Playwright smoke test. It found that closing the mobile drawer didn't return focus: the focus trap restored focus while the page was still `inert`, which browsers block. Fixed by deferring the restore by one microtask. R: The fix is covered by the e2e test, and it's why the test strategy has a browser layer.

**3. Honest scope in Figma.**
S: 42 components in code, limited time for Figma. T: Ship a useful library without overstating it. A: Built variables, styles and component sets for the most-used components first, then the remaining 20 (tables, overlays, navigation, layout), all token-bound. Recorded the built set in `FIGMA_BUILT`, so every component page says "Built" or "Specification only" at each stage. R: All 42 components now have a Figma counterpart, and anyone can see what exists without opening the file.

**4. Making drift structurally impossible.**
A: One registry entry per component feeds the playground, Storybook (generated CSF), the Figma mapping, axe tests over all 42 components, and the AI-ops consistency audit that compares Figma variant values with React props.

## Likely questions and strong answers

**Why three token layers? Isn't that overkill?**
Each layer answers a different question and changes at a different rate. Primitives change with brand refreshes, semantics with product decisions such as "what is a destructive action", and component tokens when one component needs to diverge. Without a component layer, every Button tweak becomes a semantic change that ripples through the whole product. Without semantics, dark mode means editing every component. The cost is indirection; the build rules keep it disciplined (component tokens may only reference semantics).

**How does dark mode work, in code and in Figma?**
Code: `data-theme` on any element swaps the semantic values, and component tokens are re-declared under `[data-theme]`, so the `var()` chain re-resolves even in a nested dark section. Figma: the Semantic collection has Light and Dark modes; Component variables alias Semantic ones, so switching a frame's mode re-themes everything. It is the same mental model in both tools.

**How do you decide whether something becomes a component?**
Evidence from at least two teams, no existing component that covers it with a prop, and a stable API. It ships as experimental and becomes stable after two minor releases with at least two adopters and no API changes. Otherwise it stays a documented pattern, as form validation is today.

**How do you handle breaking changes?**
One semantic version for code, tokens and Figma. A deprecation ships in a minor release with a replacement, a dev-only console warning and a migration note. Removal waits at least one major release. The dashboard tracks deprecated API usage. Example: `Card elevated` → `variant="elevated"`.

**How do you know the system is accessible?**
I don't claim conformance; a library can't conform, only products can. I claim specific checks: APG keyboard models with tests, axe on every component, token contrast tests in both themes, and a real-browser smoke test. What isn't done is listed openly: screen-reader sessions, Safari and Firefox, testing with disabled users. That is the next investment.

**How do you measure adoption and success?**
Code scanning of product repos for imports and raw-value usage, Figma library analytics (inserts, detaches), and the share of UI built from system components. Leading indicators are time to first PR for contributors and detach rate. The dashboard in this repo uses demonstration data for adoption and says so.

**How do designers and engineers stay in sync day to day?**
The same names everywhere: Figma property `Variant=Primary` maps to `variant="primary"`, and variable code syntax shows the CSS variable in Dev Mode. Every Figma component links to its source file, and 105 Code Connect templates map each Figma property to a React prop. They are validated in QA and ready to publish once the file is on a plan that supports Code Connect.

**What would you do differently, or next?**
Publish Code Connect on an eligible Figma plan and add more page templates (sign-in, onboarding, dark mode). Run Storybook play functions in CI. Do screen-reader passes and cross-browser testing. Add visual regression (for example Chromatic or Playwright screenshots) per theme. Add collision-aware positioning for menus and tooltips.

**How does AI fit in? Isn't the AI page fake?**
It's deliberately not AI. The workflows are deterministic rule-based helpers: doc generation from the registry, token suggestions for raw values, naming and duplicate audits, release notes per audience, and design–code consistency checks. Each one comes with a clearly labelled prompt template for use with an LLM. I'd add a model only where a rule can't do the job, and keep a human review step.

**How did you build the Figma file?**
I generated it through Figma's Plugin API, using the MCP integration, from the same token JSON. That keeps variables, scopes, aliases and code syntax exact. Components were scripted with variable bindings and then checked visually with screenshots. I fixed what the screenshots showed, such as auto-layout sizing that collapsed indicators. The approach is idempotent, so re-syncing tokens doesn't create duplicates.

## Numbers to remember

| Metric | Value |
| --- | --- |
| Tokens | 523 (177 primitive, 185 semantic of which 75 themed, 161 component) |
| Figma variables | 493 in 4 collections, all scoped, all with code syntax |
| Figma component sets | 47 sets (532 variants) plus 8 single components, covering all 42 components (Button alone: 90) |
| React components | 42 in 6 categories |
| Tests | 173 unit and interaction tests, including 88 contrast assertions and axe on 42 components |
| Browser checks | 70 routes × 3 viewports, plus keyboard, theme and drawer flows |
| Storybook | 110 stories, 45 docs pages |

## Questions to ask them

- How is your system funded and staffed: a central team, federated, or both?
- What's your current detach rate in Figma, and do you track it?
- How do tokens get from design to code today, and where does it break?
- Which platforms beyond web do the tokens need to serve?
- How are accessibility issues found today: audits, tooling, or user reports?
