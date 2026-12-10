import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { Alert, Badge, Button, Select, Stack, Tabs, TextInput, Table, Panel, Grid } from '@/components';
import { registry } from '@/documentation/registry';
import { changelog } from '@/governance/data';
import * as ops from '@/documentation/ai-ops';
import type { Finding } from '@/documentation/ai-ops';
import { CodeBlock, PageHeader, Prose } from '../docs-ui';

const sevTone = { error: 'error', warning: 'warning', info: 'info' } as const;
function Findings({ items, caption }: { items: Finding[]; caption: string }) {
  return (
    <Table<Finding & { i: number }>
      caption={caption}
      hideCaption
      responsive="stack"
      density="compact"
      rows={items.map((f, i) => ({ ...f, i }))}
      getRowId={(f) => String(f.i)}
      emptyState="No findings."
      columns={[
        { key: 'severity', header: 'Severity', sortValue: (f) => ['error', 'warning', 'info'].indexOf(f.severity), render: (f) => <Badge size="small" tone={sevTone[f.severity]}>{f.severity}</Badge> },
        { key: 'component', header: 'Component', sortValue: (f) => f.component ?? '' },
        { key: 'message', header: 'Finding' },
      ]}
    />
  );
}

function Workflow({ steps, children, prompt }: { steps: string[]; children: React.ReactNode; prompt: string }) {
  return (
    <Stack gap="lg">
      <ol className="docs-flow">
        {steps.map((s, i) => (
          <li key={s}><span className="docs-flow__n" aria-hidden="true">{i + 1}</span>{s}</li>
        ))}
      </ol>
      <Panel title="Run the rule-based step (live)">{children}</Panel>
      <div>
        <h3 className="atlas-text-heading-sm">Prompt template for the model step</h3>
        <CodeBlock language="text" code={prompt} label="Prompt template" />
      </div>
    </Stack>
  );
}

function DocsGen() {
  const [id, setId] = useState('button');
  const doc = registry.find((d) => d.id === id)!;
  return (
    <Workflow prompt={ops.promptTemplates.docs} steps={['Designer finishes the Figma component and fills the registry entry.', 'Generator renders Markdown from structured data (below).', 'Model polishes prose, grounded only on the registry JSON.', 'Writer reviews; diff is checked so no props were invented.', 'Merged with the component PR.']}>
      <Stack gap="md">
        <Select label="Component" value={id} onChange={(e) => setId(e.target.value)} options={registry.map((d) => ({ value: d.id, label: d.name }))} />
        <CodeBlock language="markdown" code={ops.generateDocMarkdown(doc)} label="Generated documentation" />
      </Stack>
    </Workflow>
  );
}

function Naming() {
  const [value, setValue] = useState('#2944D6');
  const [context, setContext] = useState('primary action background');
  const [run, setRun] = useState({ value, context });
  const result = useMemo(() => ops.suggestTokens(run.value, run.context), [run]);
  return (
    <Workflow prompt={ops.promptTemplates.naming} steps={['Engineer pastes a raw value found in a PR (or the style linter reports it).', 'Matcher finds primitives with that value and semantic roles that alias them.', 'Context words rank the semantic candidates.', 'Model explains the choice or drafts a token RFC if nothing fits.']}>
      <Stack as="form" gap="md" onSubmit={(e) => { e.preventDefault(); setRun({ value, context }); }}>
        <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
          <TextInput label="Raw value" value={value} onChange={(e) => setValue(e.target.value)} helperText="Try #FFFFFF, #DC3B2F, #BD2A20 or 16px" />
          <TextInput label="Where is it used?" value={context} onChange={(e) => setContext(e.target.value)} />
        </Grid>
        <div><Button type="submit" leadingIcon={<Play />}>Suggest tokens</Button></div>
        <Alert tone={result.semantic.length ? 'success' : 'warning'} title="Recommendation" live="polite">{result.advice}</Alert>
        {result.exact.length > 0 && <p>Matching primitives: {result.exact.map((t) => <code key={t.name}>{t.name} </code>)}</p>}
        {result.semantic.length > 0 && <p>Semantic candidates: {result.semantic.map((t) => <code key={t.name}>{t.name} </code>)}</p>}
      </Stack>
    </Workflow>
  );
}

function Audit() {
  const findings = useMemo(() => ops.auditComponents(), []);
  return (
    <Workflow prompt={ops.promptTemplates.audit} steps={['Nightly job loads the registry.', 'Deterministic rules flag lifecycle and coverage violations (below).', 'Model reviews prose quality and edge cases on top of the baseline.', 'Findings become tickets for owning teams.']}>
      <p className="atlas-text-secondary">{findings.filter((f) => f.severity === 'error').length} errors, {findings.filter((f) => f.severity === 'warning').length} warnings, {findings.filter((f) => f.severity === 'info').length} info, across {registry.length} components.</p>
      <Findings items={findings} caption="Component audit findings" />
    </Workflow>
  );
}

function Duplicates() {
  const pairs = useMemo(() => ops.findDuplicates(), []);
  const dupValues = useMemo(() => ops.duplicatePrimitiveValues(), []);
  return (
    <Workflow prompt={ops.promptTemplates.duplicates} steps={['Proposal submitted, or nightly scan of the registry and product repos.', 'Name similarity (bigram Dice) and Figma property overlap shortlist candidate pairs.', 'Model compares specs and classifies DUPLICATE / OVERLAP / DISTINCT.', 'Core team decides; requester is pointed to the existing component.']}>
      <Stack gap="md">
        <Table
          caption="Possible duplicate components"
          responsive="stack"
          density="compact"
          rows={pairs.map((p, i) => ({ ...p, id: String(i) }))}
          getRowId={(p) => p.id}
          columns={[
            { key: 'a', header: 'Component A' },
            { key: 'b', header: 'Component B' },
            { key: 'nameScore', header: 'Name similarity', align: 'end', render: (p) => `${Math.round(p.nameScore * 100)}%` },
            { key: 'propOverlap', header: 'Property overlap', align: 'end', render: (p) => `${Math.round(p.propOverlap * 100)}%` },
          ]}
        />
        <Prose><p>Expected result: pairs like Modal/Dialog and Button/Icon Button are flagged, and are <em>intentional</em> compositions (documented in “Composed of”). That is the point of a human decision step.</p></Prose>
        <p><strong>Duplicate primitive colour values:</strong> {dupValues.length === 0 ? 'none found' : dupValues.map((d) => `${d.value} (${d.names.join(', ')})`).join('; ')}</p>
      </Stack>
    </Workflow>
  );
}

function A11yGen() {
  const [id, setId] = useState('dropdown-menu');
  const doc = registry.find((d) => d.id === id)!;
  return (
    <Workflow prompt={ops.promptTemplates.a11y} steps={['Pick a component (or a new proposal).', 'Generator merges global WCAG 2.2 AA checks, category checks and the component keyboard model.', 'Model adds expected screen reader announcements per AT.', 'Accessibility champion runs it and records results.']}>
      <Stack gap="md">
        <Select label="Component" value={id} onChange={(e) => setId(e.target.value)} options={registry.map((d) => ({ value: d.id, label: d.name }))} />
        <CodeBlock language="markdown" code={ops.a11yChecklist(doc).map((c) => `- [ ] ${c}`).join('\n')} label="Generated accessibility checklist" />
      </Stack>
    </Workflow>
  );
}

function Changes() {
  const [version, setVersion] = useState(changelog[0].version);
  const [audience, setAudience] = useState<'engineers' | 'designers' | 'leadership'>('designers');
  return (
    <Workflow prompt={ops.promptTemplates.changes} steps={['Changesets merged during the release window.', 'Generator groups changes by impact and audience.', 'Model rewrites in plain language per audience.', 'Release manager approves before announcement.']}>
      <Stack gap="md">
        <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
          <Select label="Release" value={version} onChange={(e) => setVersion(e.target.value)} options={changelog.map((c) => ({ value: c.version, label: `v${c.version}` }))} />
          <Select label="Audience" value={audience} onChange={(e) => setAudience(e.target.value as never)} options={[{ value: 'designers', label: 'Designers' }, { value: 'engineers', label: 'Engineers' }, { value: 'leadership', label: 'Leadership' }]} />
        </Grid>
        <CodeBlock language="text" code={ops.changeSummary(version, audience)} label="Generated release summary" />
      </Stack>
    </Workflow>
  );
}

function Migration() {
  const [from, setFrom] = useState('0.9.0');
  const [to, setTo] = useState('1.4.0');
  return (
    <Workflow prompt={ops.promptTemplates.migration} steps={['Choose current and target versions.', 'Generator collects breaking changes and deprecations in range.', 'Model writes before/after examples.', 'Codemod coverage verified by the core team.']}>
      <Stack gap="md">
        <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
          <TextInput label="From version" value={from} onChange={(e) => setFrom(e.target.value)} />
          <Select label="To version" value={to} onChange={(e) => setTo(e.target.value)} options={changelog.map((c) => ({ value: c.version, label: c.version }))} />
        </Grid>
        <CodeBlock language="markdown" code={ops.migrationDoc(from, to)} label="Generated migration guide" />
      </Stack>
    </Workflow>
  );
}

function Consistency() {
  const findings = useMemo(() => ops.designCodeConsistency(), []);
  const issues = findings.filter((f) => f.severity !== 'info');
  return (
    <Workflow prompt={ops.promptTemplates.consistency} steps={['Read Figma component properties (via the Figma MCP server / REST API) and React prop types.', 'Diff variant values and names (below, using the registry’s Figma mapping).', 'Model explains drift and proposes the fix on the right side.', 'Fix lands in Figma or code; check re-runs in CI.']}>
      <p className="atlas-text-secondary">{issues.length} drift warnings, {findings.length - issues.length} properties in sync.</p>
      <Findings items={findings} caption="Design-to-code consistency findings" />
    </Workflow>
  );
}

export function AIOps() {
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Practice" title="AI-assisted design operations" lead="Where AI fits in maintaining Atlas: as a drafting and checking layer on top of structured system data, with humans owning every decision." />
      <Alert tone="warning" title="No AI model is connected">
        Every “Run” on this page executes deterministic, rule-based code in <code>src/documentation/ai-ops.ts</code> (and is unit tested). The prompt templates show the model step a team would add in production. Rule-based output doubles as grounding context and as a guardrail to catch hallucinated props or tokens.
      </Alert>
      <Tabs
        aria-label="AI workflows"
        activation="manual"
        items={[
          { id: 'docs', label: 'Documentation', content: <DocsGen /> },
          { id: 'naming', label: 'Token naming', content: <Naming /> },
          { id: 'audit', label: 'Component audit', content: <Audit /> },
          { id: 'dupes', label: 'Duplicates', content: <Duplicates /> },
          { id: 'a11y', label: 'A11y checklist', content: <A11yGen /> },
          { id: 'changes', label: 'Change summary', content: <Changes /> },
          { id: 'migration', label: 'Migration docs', content: <Migration /> },
          { id: 'consistency', label: 'Design ↔ code', content: <Consistency /> },
        ]}
      />
    </div>
  );
}
