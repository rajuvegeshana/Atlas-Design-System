import { Alert, Badge, Link } from '@/components';
import { registry } from '@/documentation/registry';
import { DocSection, KeyValueTable, PageHeader, Prose } from '../docs-ui';

export function Accessibility() {
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Practice" title="Accessibility" lead="Atlas targets WCAG 2.2 Level AA. Accessibility is built into primitives so product teams inherit it, and verified with automated and manual checks. This page states what was tested and what was not." />
      <Alert tone="info" title="Compliance statement">
        Atlas does not claim WCAG conformance: conformance applies to complete pages and products, not to a component library. What is claimed below is limited to the checks listed under “How it was tested”.
      </Alert>
      <DocSection title="Principles built into every component">
        <KeyValueTable
          caption="Accessibility principles"
          head={['Principle', 'How Atlas implements it', 'WCAG']}
          rows={[
            ['Semantic HTML first', 'Native button, a, input, select, fieldset/legend, table, dl, nav. ARIA only for patterns HTML lacks (tabs, menu, switch, dialog).', '1.3.1, 4.1.2'],
            ['Keyboard operable', 'Every interactive component has a documented keyboard model following WAI-ARIA APG; roving tabindex for composite widgets.', '2.1.1, 2.1.2'],
            ['Visible focus', 'Single 2px ring with 2px offset, border.focus ≥ 3:1 against all backgrounds in both themes.', '2.4.7, 2.4.11, 1.4.11'],
            ['Contrast', 'Semantic text/background pairs ≥ 4.5:1 and UI boundaries ≥ 3:1, enforced by unit tests on resolved tokens.', '1.4.3, 1.4.11'],
            ['Not colour alone', 'Status uses text + icon; inline links underlined; Alert tone in visually hidden text.', '1.4.1'],
            ['Forms', 'Programmatic labels, errors linked via aria-describedby and aria-invalid, native required.', '1.3.1, 3.3.1, 3.3.2'],
            ['Status messages', 'Toast region aria-live polite, errors role="alert", counters polite.', '4.1.3'],
            ['Modal behaviour', 'Focus moved in, trapped, restored; Escape closes; background inert; scroll locked.', '2.4.3, 2.1.2'],
            ['Content on hover/focus', 'Tooltip dismissible (Esc), hoverable and persistent.', '1.4.13'],
            ['Timing', 'Toasts pause on hover/focus; errors persist until dismissed.', '2.2.1'],
            ['Target size', 'Smallest control 32px; checkbox/switch hit areas extended to ≥ 24px.', '2.5.8'],
            ['Reduced motion', 'Durations collapse to 0ms via tokens; spinners slow; skeleton shimmer off.', '2.3.3 (AAA, adopted)'],
            ['Reflow & zoom', 'Mobile-first layouts at 320px; tables stack or scroll in a focusable region.', '1.4.10'],
            ['Forced colours', 'Key components add forced-colors fallbacks (buttons, inputs, switches, progress).', '1.4.11'],
          ]}
        />
      </DocSection>
      <DocSection title="How it was tested">
        <KeyValueTable
          caption="Testing methods"
          head={['Method', 'Scope', 'Status']}
          rows={[
            ['Unit + interaction tests (Vitest, Testing Library, user-event)', 'Keyboard and ARIA behaviour of Button, IconButton, TextInput, Checkbox, Switch, Tabs (automatic and manual activation), DropdownMenu, Modal focus trap and restore, Tooltip, Alert, Pagination and Table sort and selection', <Badge key="a" tone="success">Automated (npm test)</Badge>],
            ['axe-core in unit tests (jsdom)', 'Default render of all 42 components plus open Modal and open Dropdown Menu, WCAG 2.0–2.2 A/AA rules. Colour contrast is excluded here because jsdom has no layout; it is covered by the next row.', <Badge key="b" tone="success">Automated (npm test)</Badge>],
            ['Contrast tests on resolved tokens', '44 text, action, feedback, border and focus pairs, light and dark themes (88 assertions)', <Badge key="c" tone="success">Automated (npm test)</Badge>],
            ['Browser smoke test (Playwright, Chromium)', 'Every portal route at 375 / 768 / 1280px: no errors, no horizontal overflow. Skip link is the first Tab stop, route changes move focus to the h1, theme toggle works, mobile drawer closes on Escape and returns focus.', <Badge key="e" tone="success">Automated (npm run e2e)</Badge>],
            ['Storybook a11y addon (axe)', 'Runs on every story in the browser, including colour contrast', <Badge key="d">Available, run manually</Badge>],
            ['Screen reader testing (VoiceOver, NVDA, TalkBack)', 'All interactive components', <Badge key="f" tone="warning">Not yet done: requires a real device session</Badge>],
            ['Testing with disabled users', 'Key flows', <Badge key="g" tone="warning">Not done</Badge>],
          ]}
        />
      </DocSection>
      <DocSection title="Known limitations">
        <Prose>
          <ul>
            <li>Table <code>responsive="stack"</code> changes display of table elements on mobile; some screen readers drop table semantics in that mode. Labels are kept via <code>data-label</code>; prefer <code>scroll</code> for complex data.</li>
            <li>Menu and tooltip positioning is CSS-based (no collision detection); near viewport edges content may need <code>align="end"</code>.</li>
            <li>Notification feed keyboard shortcuts (APG feed pattern) are not implemented (component is experimental).</li>
            <li>Date Input relies on native date input accessibility, which varies by browser.</li>
            <li>Storybook play-function tests run in the Interactions panel only; the Storybook test runner is not set up in CI yet.</li>
            <li>Focus restore after closing an overlay was broken in real browsers (the page was still <code>inert</code> when focus returned) while jsdom tests passed. The browser smoke test caught it; it is now fixed and covered there.</li>
          </ul>
        </Prose>
      </DocSection>
      <DocSection title="Per-component notes">
        <KeyValueTable caption="Accessibility per component" head={['Component', 'Review status (demo data)', 'Key behaviour']} rows={registry.map((d) => [<Link key="l" href={`#/components/${d.id}`}>{d.name}</Link>, <Badge key="b" size="small" tone={d.meta.a11y === 'passed' ? 'success' : 'warning'}>{d.meta.a11y}</Badge>, d.accessibility.notes[0]])} />
      </DocSection>
    </div>
  );
}
