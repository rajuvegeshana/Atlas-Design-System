# Accessibility

**Target:** WCAG 2.2 Level AA. **Claim:** Atlas does not claim WCAG conformance. Conformance applies to complete pages and products, not to a component library. What is claimed is limited to the checks below.

## Built into the primitives

| Area | Approach | WCAG |
| --- | --- | --- |
| Semantics | Native elements first (`button`, `input`, `select`, `fieldset`/`legend`, `nav`, `table`). ARIA only where HTML has no equivalent (tabs, menu, switch, combobox). | 1.3.1, 4.1.2 |
| Keyboard | Every interactive component is operable by keyboard and follows the WAI-ARIA APG pattern: roving tabindex for tabs and menus, Escape closes overlays, arrow keys inside composite widgets. | 2.1.1, 2.1.2 |
| Focus | One 2px `border.focus` ring with a 2px offset, `:focus-visible` only. Overlays trap focus, make the page `inert` and restore focus on close. Route changes move focus to the page h1. | 2.4.3, 2.4.7, 2.4.11 |
| Forms | Real `<label for>`. Helper and error text linked by `aria-describedby`, error first. `aria-invalid`. Native `required` with an `aria-hidden` asterisk. Errors use icon and text, never colour alone. | 1.3.1, 3.3.1, 3.3.2 |
| Contrast | Semantic text pairs ≥ 4.5:1, UI boundaries and focus ≥ 3:1, in both themes, enforced by tests. | 1.4.3, 1.4.11 |
| Target size | Small controls are 32px. Checkbox, radio and switch hit areas extend past the visual indicator. | 2.5.8 |
| Motion | Reduced-motion mode removes transitions; spinners keep rotating slowly. | 2.3.3 |
| Live regions | Alert is silent by default and opts into `status` or `alert`. Toasts use a polite region. Loading buttons set `aria-busy`. | 4.1.3 |

## How it was tested

| Method | Scope | Status |
| --- | --- | --- |
| Unit and interaction tests (Vitest, Testing Library, user-event) | Keyboard and ARIA behaviour of Button, IconButton, TextInput, Checkbox, Switch, Tabs (automatic and manual), DropdownMenu, Modal (trap and restore), Tooltip, Alert, Pagination, Table | Automated, passing |
| axe-core (jsdom) | Default render of all 42 components, plus open Modal and open Dropdown Menu. WCAG 2.0–2.2 A and AA rules, except colour contrast (no layout in jsdom). | Automated, passing |
| Token contrast tests | 44 pairs × 2 themes = 88 assertions | Automated, passing |
| Browser smoke test (Playwright, Chromium) | 70 routes × 375/768/1280: no errors and no overflow. Skip link, route focus, theme toggle, drawer Escape and focus return. | Automated, passing |
| Storybook a11y addon | Every story, in the browser, including contrast | Available; not run in CI |
| Screen readers (VoiceOver, NVDA, TalkBack) | All interactive components | **Not done.** Needs real device sessions. |
| Safari, Firefox, Windows High Contrast | Rendering and focus | **Not done.** Forced-colors CSS exists for Button but is unverified. |
| Testing with disabled users | Key flows | **Not done** |

## A bug the browser test caught

Closing the mobile navigation drawer did not return focus to the menu button in Chrome, although the jsdom test for Modal passed. The cause: the focus-trap cleanup called `.focus()` while the page was still `inert`, and browsers refuse to focus inside an inert subtree. jsdom does not implement `inert`. The fix defers the restore with `queueMicrotask`, so the inert attribute is removed first. The e2e test now covers it. This is why the system has a real-browser layer as well as unit tests.

## Known limitations

- Table `responsive="stack"` changes how table elements display on mobile. Some screen readers drop table semantics in that mode. Prefer `scroll` for complex data.
- Menu and tooltip positioning is CSS only, with no collision detection.
- Notification feed shortcuts from the APG feed pattern are not implemented (the component is experimental).
- Date Input inherits browser-specific accessibility of `<input type="date">`.
