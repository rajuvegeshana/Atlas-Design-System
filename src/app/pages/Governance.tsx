import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Badge, Stack, Alert, Card, Grid, Checkbox, Progress, Panel } from '@/components';
import { changelog, owners, proposals } from '@/governance/data';
import { governancePages } from '../navigation';
import { CodeBlock, DemoLabel, DocSection, KeyValueTable, PageHeader, Prose } from '../docs-ui';
import { NotFound } from './NotFound';
import { useState } from 'react';

const steps = [
  ['Identify a product need', 'A team documents the user problem, where it occurs and why existing components do not solve it. Evidence over preference: screenshots, research, usage counts.'],
  ['Check existing components', 'Search the inventory and the AI duplicate check. 60% of requests end here with "use X with this configuration" or a small extension of an existing component.'],
  ['Submit a proposal', 'Open a proposal (template below) in the design-system repo. It gets an NP-number and appears on the dashboard.'],
  ['Usability & accessibility review', 'Accessibility champions review the interaction model against WAI-ARIA patterns and WCAG 2.2 AA before any pixels are polished.'],
  ['Architecture & token review', 'Core team checks API shape against naming standards, composition opportunities, and that every value maps to an existing token (or a new token proposal).'],
  ['Design approval', 'Figma component built from library variables with full variant/property coverage; reviewed in design crit.'],
  ['Engineering validation', 'React implementation with unit tests, keyboard tests, axe in Storybook, visual review in light/dark and three breakpoints.'],
  ['Documentation', 'Registry entry: usage, do/don’t, accessibility notes, tokens, Figma mapping, playground controls. Docs coverage must be "complete" for stable.'],
  ['Release', 'Ships as experimental in a minor release with a changelog entry and release note.'],
  ['Adoption tracking', 'Usage is measured (code scanning + Figma library analytics). After two minor releases with ≥2 adopting teams and no API changes, it is promoted to stable.'],
];

function Contribution() {
  return (
    <>
      <Prose>
        <p>Atlas runs a <strong>federated model</strong>: a small core team owns tokens, infrastructure and quality gates; product teams contribute components through a defined path. The goal is that contributing is easier than building a one-off.</p>
      </Prose>
      <ol className="docs-steps">
        {steps.map(([title, body], i) => (
          <li key={title} className="docs-steps__item">
            <span className="docs-steps__num" aria-hidden="true">{i + 1}</span>
            <div>
              <h3 className="atlas-text-heading-sm">{title}</h3>
              <p className="atlas-text-secondary">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <DocSection title="Proposal template">
        <CodeBlock
          language="markdown"
          label="Proposal template"
          code={`## Proposal: <Component name>
**Requesting team:**            **Product surfaces:**
### Problem
What user problem does this solve? Where does it occur today? (links, screenshots)
### Existing alternatives considered
Which Atlas components were evaluated and why they fall short.
### Proposed API
Props, variants, sizes, states. Composition with existing components.
### Accessibility
WAI-ARIA pattern, keyboard model, screen reader expectations.
### Tokens
Existing tokens used; any new tokens requested (with semantic justification).
### Adoption
Teams committed to adopt within two releases.`}
        />
      </DocSection>
      <DocSection title="Contribution types">
        <KeyValueTable caption="Contribution types" head={['Type', 'Example', 'Path']} rows={[['Fix', 'Focus ring clipped in ButtonGroup', 'PR directly; 1 core reviewer'], ['Enhancement', 'Add `count` to Tabs', 'Issue → PR; core + owner review'], ['New component', 'Combobox', 'Full 10-step proposal'], ['New token', 'color.feedback.neutral', 'Token RFC; core review; Figma sync']]} />
      </DocSection>
    </>
  );
}

function Versioning() {
  return (
    <>
      <Prose>
        <p>Atlas follows <strong>semantic versioning</strong> for the package, the tokens and the Figma library together; one version number describes all three so designers and engineers can say “we are on 1.4”.</p>
      </Prose>
      <KeyValueTable
        caption="Release types"
        head={['Release', 'Contains', 'Example', 'Consumer effort']}
        rows={[
          [<Badge key="m" tone="error">Major (2.0.0)</Badge>, 'Breaking changes: removed/renamed props or tokens, changed default behaviour, raised peer dependency.', 'Remove deprecated Card `elevated`; rename `tone="danger"` → `"error"`.', 'Follow migration guide; codemods provided.'],
          [<Badge key="n" tone="brand">Minor (1.5.0)</Badge>, 'New components, props, tokens or variants; deprecations (with warnings).', 'Add Combobox; add Table `density`.', 'None required. Opt in.'],
          [<Badge key="p">Patch (1.4.1)</Badge>, 'Bug fixes, accessibility fixes, visual corrections within spec.', 'Fix focus restore in Drawer.', 'None.'],
        ]}
      />
      <DocSection title="What counts as breaking">
        <ul className="docs-list">
          <li>Removing or renaming a component, prop, prop value, CSS variable or Figma property.</li>
          <li>Changing a default (e.g. Button default size), or a semantic token’s <em>meaning</em>.</li>
          <li>Changing DOM structure that consumers can reasonably target (documented class names).</li>
          <li><strong>Not</strong> breaking: tuning a primitive colour within contrast targets, internal refactors, adding optional props.</li>
        </ul>
      </DocSection>
      <DocSection title="Backward compatibility policy">
        <Prose>
          <p>Deprecated APIs keep working for <strong>at least one full minor cycle and a minimum of 90 days</strong> before removal in the next major. During that window they log a development-only console warning with a link to the migration guide, and are flagged in the dashboard. Majors ship at most twice a year, announced one release in advance.</p>
        </Prose>
      </DocSection>
    </>
  );
}

const lifecycle = [
  ['Proposed', 'info', 'Accepted proposal; design and API in progress. Not in the package.'],
  ['Experimental', 'warning', 'Shipped behind no flag but labelled; API may change in a minor. Needs owner sign-off to use in production.'],
  ['Stable', 'success', 'Full docs, a11y review passed, ≥2 adopting teams. Breaking changes only in majors.'],
  ['Deprecated', 'error', 'Replacement available. Still works; warns in development; scheduled for removal.'],
  ['Removed', 'neutral', 'Deleted in a major release. Migration guide and codemod remain available.'],
] as const;

function Lifecycle() {
  return (
    <>
      <div className="docs-lifecycle" role="list" aria-label="Component lifecycle">
        {lifecycle.map(([name, tone, body], i) => (
          <div key={name} role="listitem" className="docs-lifecycle__stage">
            <Badge tone={tone} dot>{name}</Badge>
            <p className="atlas-text-secondary">{body}</p>
            {i < lifecycle.length - 1 && <ArrowRight aria-hidden="true" className="docs-lifecycle__arrow" />}
          </div>
        ))}
      </div>
      <DocSection title="How consumers are informed">
        <ol className="docs-list">
          <li><strong>Changelog and release notes</strong> list the deprecation with the replacement and removal version.</li>
          <li><strong>TypeScript</strong>: the prop is marked <code>@deprecated</code>, so editors strike it through.</li>
          <li><strong>Runtime</strong>: a one-time development console warning links to the migration guide.</li>
          <li><strong>Figma</strong>: the component is moved to a “⚠ Deprecated” page, its description states the replacement, and library update notes call it out.</li>
          <li><strong>Dashboard</strong>: usage of deprecated APIs is tracked per team; owners get a migration ticket.</li>
          <li><strong>Office hours</strong> are scheduled before the removal major.</li>
        </ol>
      </DocSection>
      <DocSection title="Worked example: Card elevated prop">
        <Alert tone="warning" title="Deprecated in 1.4.0, removal in 2.0.0">This is implemented in the code: passing <code>elevated</code> still renders the elevated variant and logs a warning in development.</Alert>
        <CodeBlock code={`// Before (deprecated, still works in 1.x)
<Card elevated>…</Card>

// After
<Card variant="elevated">…</Card>`} label="Card migration" />
        <CodeBlock code={`interface CardProps {
  /**
   * @deprecated since 1.4.0. Use \`variant="elevated"\`. Will be removed in 2.0.0.
   */
  elevated?: boolean;
}`} label="Deprecation in the type definition" />
      </DocSection>
    </>
  );
}

function Naming() {
  return (
    <>
      <KeyValueTable
        caption="Naming standards"
        head={['Thing', 'Convention', 'Example']}
        rows={[
          ['Components (React)', 'PascalCase noun, no prefix', 'Button, SidebarNav, ConfirmationDialog'],
          ['Components (Figma)', 'Title Case, same words as React', 'Button, Sidebar Navigation / Item'],
          ['Props', 'camelCase; booleans read as adjectives', 'fullWidth, loading, dismissible'],
          ['Prop values', 'lowercase strings from shared unions', "size='small' | 'medium' | 'large'"],
          ['Figma properties', 'Title Case; values match React values capitalised', 'Size = Small | Medium | Large'],
          ['Events', 'on + Verb / on + Noun + Change', 'onClick, onOpenChange, onSelectionChange'],
          ['CSS classes', 'atlas-block__element--modifier (BEM)', '.atlas-button--primary'],
          ['CSS variables', '--atlas-{token.path.with.dashes}', '--atlas-color-text-primary'],
          ['Tokens', 'category.concept.variant.state', 'color.action.primary.hover'],
          ['Files', 'One folder per component: Name.tsx, Name.css, Name.test.tsx, Name.stories.tsx, index.ts', 'components/actions/Button/'],
        ]}
      />
      <DocSection title="Shared vocabularies">
        <Prose><p>Every component draws from the same unions in <code>src/utilities/types.ts</code>: <code>Size</code>, <code>Tone</code>, <code>FeedbackTone</code>, <code>Orientation</code>, <code>Space</code>. A designer who learns “tone” on Badge already knows it on Alert, Toast and Progress.</p></Prose>
      </DocSection>
    </>
  );
}

const checklist = {
  'Design': ['Solves a documented need not met by existing components', 'Built from library variables only (no detached values)', 'All variants, sizes and states designed, light and dark', 'Responsive behaviour defined for mobile, tablet, desktop', 'Content guidelines: labels, errors, empty states'],
  'Accessibility': ['Follows a WAI-ARIA Authoring Practices pattern (or native element)', 'Fully operable by keyboard; focus order logical; focus visible', 'Text contrast ≥ 4.5:1, UI/focus contrast ≥ 3:1 in both themes', 'Target size ≥ 24×24px', 'Tested with VoiceOver + Safari and NVDA + Firefox', 'Respects reduced motion'],
  'Engineering': ['Typed props with shared unions; no `any`', 'Controlled and uncontrolled where stateful', 'Forwards refs and native attributes', 'Zero raw values in CSS (lint:styles passes)', 'Unit + keyboard tests; axe passes in Storybook', 'No new runtime dependency without core approval'],
  'Documentation': ['Registry entry complete (usage, do/don’t, a11y, tokens, Figma)', 'Storybook stories for every variant and state', 'Figma ↔ React property table', 'Changelog entry'],
};

function Review() {
  const [done, setDone] = useState<string[]>([]);
  const total = Object.values(checklist).flat().length;
  return (
    <>
      <Progress label="Checklist progress (interactive, not saved)" value={done.length} max={total} showValue valueText={`${done.length} of ${total}`} />
      <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
        {Object.entries(checklist).map(([group, items]) => (
          <Panel key={group} title={group}>
            <Stack gap="sm">
              {items.map((it) => (
                <Checkbox key={it} label={it} checked={done.includes(it)} onChange={() => setDone((d) => (d.includes(it) ? d.filter((x) => x !== it) : [...d, it]))} />
              ))}
            </Stack>
          </Panel>
        ))}
      </Grid>
    </>
  );
}

function Release() {
  return (
    <>
      <ol className="docs-steps">
        {[
          ['Freeze (Monday)', 'Merge window closes; release branch cut. Changesets list every change with its semver impact.'],
          ['Verify', 'CI: tokens build, typecheck, lint, style lint, token audit, unit tests, Storybook build with axe, visual regression in light/dark × 3 viewports.'],
          ['Figma library', 'Variables synced from tokens/build/figma-variables.json; component changes published as a library update with matching version in the description.'],
          ['Publish (Wednesday)', 'npm publish with provenance; Storybook and this portal deployed; git tag.'],
          ['Announce', 'Release notes in #design-system, changelog updated, deprecations highlighted, migration guide linked.'],
          ['Monitor', 'Adoption and error dashboards for one week; patch releases as needed.'],
        ].map(([title, body], i) => (
          <li key={title} className="docs-steps__item">
            <span className="docs-steps__num" aria-hidden="true">{i + 1}</span>
            <div><h3 className="atlas-text-heading-sm">{title}</h3><p className="atlas-text-secondary">{body}</p></div>
          </li>
        ))}
      </ol>
      <Prose><p>Cadence: minor releases every two weeks, patches as needed, majors at most twice a year.</p></Prose>
    </>
  );
}

function Changelog() {
  return (
    <Stack gap="md">
      <DemoLabel>Demonstration release history</DemoLabel>
      {changelog.map((c) => (
        <Card key={c.version} padding="compact">
          <Stack direction="horizontal" gap="sm" wrap>
            <h2 className="atlas-text-heading-sm">v{c.version}</h2>
            <Badge tone={c.type === 'major' ? 'error' : c.type === 'minor' ? 'brand' : 'neutral'}>{c.type}</Badge>
            <time className="atlas-text-secondary" dateTime={c.date}>{c.date}</time>
          </Stack>
          <p>{c.summary}</p>
          <ul className="docs-list">
            {c.changes.map((ch) => (
              <li key={ch.text}><Badge size="small" tone={ch.kind === 'Breaking' || ch.kind === 'Removed' ? 'error' : ch.kind === 'Deprecated' ? 'warning' : ch.kind === 'Added' ? 'success' : 'neutral'}>{ch.kind}</Badge> {ch.text}</li>
            ))}
          </ul>
        </Card>
      ))}
    </Stack>
  );
}

function Migration() {
  return (
    <>
      <Prose><p>Upgrading from <strong>1.x to 2.0</strong> (planned). Each step lists the search pattern, the change and whether a codemod handles it.</p></Prose>
      <KeyValueTable
        caption="2.0 migration steps"
        head={['Change', 'Find', 'Replace', 'Codemod']}
        rows={[
          ['Card elevated removed', <code key="a">{'<Card elevated'}</code>, <code key="b">{'<Card variant="elevated"'}</code>, 'Yes'],
          ['Badge tone "danger" removed', <code key="c">tone="danger"</code>, <code key="d">tone="error"</code>, 'Yes'],
          ['Semantic token rename', <code key="e">--atlas-color-surface-*</code>, <code key="f">--atlas-color-background-*</code>, 'Yes (CSS + TS)'],
          ['SplitButton graduates to stable', '—', 'No change if you used documented props', 'n/a'],
        ]}
      />
      <CodeBlock language="bash" label="Codemod command" code={`npx @atlas/codemods 2.0 ./src --dry-run   # preview\nnpx @atlas/codemods 2.0 ./src             # apply`} />
      <Alert tone="info" title="Illustrative">The codemod package is described as part of the governance model; it is not implemented in this repository.</Alert>
    </>
  );
}

function Ownership() {
  return (
    <>
      <KeyValueTable caption="Ownership" head={['Area', 'Owning team', 'Responsibilities']} rows={owners.map((o) => [o.area, o.team, o.responsibilities])} />
      <DocSection title="RACI for a new component">
        <KeyValueTable caption="RACI" head={['Activity', 'Contributing team', 'DS core', 'A11y champions', 'Owning area']} rows={[['Proposal', 'R/A', 'C', 'C', 'C'], ['Design', 'R', 'A', 'C', 'C'], ['Accessibility review', 'C', 'I', 'R/A', 'I'], ['Implementation', 'R', 'A', 'C', 'C'], ['Documentation', 'R', 'A', 'C', 'I'], ['Maintenance after stable', 'I', 'C', 'C', 'R/A']]} />
        <p className="atlas-text-secondary">R = Responsible, A = Accountable, C = Consulted, I = Informed.</p>
      </DocSection>
      <DocSection title="Open proposals">
        <DemoLabel />
        <KeyValueTable caption="Proposals" head={['ID', 'Title', 'Requester', 'Stage']} rows={proposals.map((p) => [p.id, p.title, p.requester, p.stage])} />
      </DocSection>
    </>
  );
}

const pages: Record<string, { lead: string; body: () => ReactNode }> = {
  contribution: { lead: 'A ten-step path from product need to adopted component.', body: Contribution },
  versioning: { lead: 'One semantic version for code, tokens and the Figma library.', body: Versioning },
  lifecycle: { lead: 'Proposed → Experimental → Stable → Deprecated → Removed, and how people are told.', body: Lifecycle },
  naming: { lead: 'One vocabulary across Figma, React, CSS and tokens.', body: Naming },
  review: { lead: 'The quality gate every component passes before it is called stable.', body: Review },
  release: { lead: 'A predictable two-week release train.', body: Release },
  changelog: { lead: 'What changed, when, and what it means for you.', body: Changelog },
  migration: { lead: 'Step-by-step upgrades with codemods for breaking changes.', body: Migration },
  ownership: { lead: 'Who owns what, and who decides.', body: Ownership },
};

export function Governance({ id }: { id: string }) {
  const page = pages[id];
  const meta = governancePages.find((p) => p.id === id);
  if (!page || !meta) return <NotFound />;
  const Body = page.body;
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Governance" title={meta.label} lead={page.lead} />
      <Body />
    </div>
  );
}
