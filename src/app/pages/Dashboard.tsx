import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { Grid, Card, Stack, Badge, Table, SearchInput, Select, Panel, Progress, EmptyState, Button, Alert, Link } from '@/components';
import { registry, categories, type ComponentDoc } from '@/documentation/registry';
import { tokens } from '@/tokens/generated/tokens';
import { proposals, changelog } from '@/governance/data';
import { DemoLabel, PageHeader, StatusBadge } from '../docs-ui';

function Metric({ label, value, hint, demo }: { label: string; value: string | number; hint?: string; demo?: boolean }) {
  return (
    <Card padding="compact" className="docs-metric">
      <p className="atlas-text-label-sm atlas-text-secondary">{label}</p>
      <p className="docs-metric__value">{value}</p>
      {hint && <p className="atlas-text-body-sm atlas-text-secondary">{hint}</p>}
      {demo && <DemoLabel>Demo data</DemoLabel>}
    </Card>
  );
}

const docsTone = { complete: 'success', partial: 'warning', missing: 'error' } as const;
const a11yTone = { passed: 'success', 'in-review': 'warning', 'not-started': 'error' } as const;

export function Dashboard() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [docs, setDocs] = useState('all');
  const [a11y, setA11y] = useState('all');

  const count = (s: string) => registry.filter((d) => d.status === s).length;
  const docsComplete = registry.filter((d) => d.meta.docs === 'complete').length;
  const a11yPassed = registry.filter((d) => d.meta.a11y === 'passed').length;
  const pct = (n: number) => Math.round((n / registry.length) * 100);

  const filtered = useMemo(
    () =>
      registry.filter(
        (d) =>
          (category === 'all' || d.category === category) &&
          (status === 'all' || d.status === status) &&
          (docs === 'all' || d.meta.docs === docs) &&
          (a11y === 'all' || d.meta.a11y === a11y) &&
          d.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, category, status, docs, a11y],
  );
  const filtersActive = query || category !== 'all' || status !== 'all' || docs !== 'all' || a11y !== 'all';
  const reset = () => {
    setQuery('');
    setCategory('all');
    setStatus('all');
    setDocs('all');
    setA11y('all');
  };
  const recent = [...registry].sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated)).slice(0, 6);
  const topAdoption = [...registry].sort((a, b) => b.meta.adoption - a.meta.adoption);
  const TEAMS = 16;

  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="Management"
        title="System dashboard"
        lead="Health of the Atlas library: lifecycle, coverage, adoption and incoming work."
        meta={<DemoLabel>Adoption, dates, owners and proposals are demonstration data. Counts are computed from source.</DemoLabel>}
      />
      <Grid columns={{ mobile: 2, tablet: 3, desktop: 6 }} gap="md">
        <Metric label="Total components" value={registry.length} hint="From the registry" />
        <Metric label="Stable" value={count('stable')} />
        <Metric label="Experimental" value={count('experimental')} />
        <Metric label="Deprecated" value={count('deprecated')} hint="1 deprecated API (Card.elevated)" />
        <Metric label="Design tokens" value={tokens.length} hint={`${tokens.filter((t) => t.layer === 'component').length} component-level`} />
        <Metric label="Open proposals" value={proposals.filter((p) => !['Approved', 'Declined'].includes(p.stage)).length} demo />
      </Grid>
      <Grid columns={{ mobile: 1, desktop: 3 }} gap="md">
        <Panel title="Documentation coverage">
          <Stack gap="md">
            <Progress label="Complete documentation" value={docsComplete} max={registry.length} showValue valueText={`${docsComplete} of ${registry.length} (${pct(docsComplete)}%)`} tone="success" />
            <p className="atlas-text-secondary">Partial: {registry.filter((d) => d.meta.docs === 'partial').map((d) => d.name).join(', ') || 'none'}.</p>
          </Stack>
        </Panel>
        <Panel title="Accessibility review">
          <Stack gap="md">
            <Progress label="Review passed" value={a11yPassed} max={registry.length} showValue valueText={`${a11yPassed} of ${registry.length} (${pct(a11yPassed)}%)`} tone={a11yPassed === registry.length ? 'success' : 'warning'} />
            <p className="atlas-text-secondary">In review: {registry.filter((d) => d.meta.a11y === 'in-review').map((d) => d.name).join(', ') || 'none'}.</p>
          </Stack>
        </Panel>
        <Panel title="Pending proposals" flush>
          <ul className="docs-plain-list">
            {proposals.filter((p) => p.stage !== 'Declined').map((p) => (
              <li key={p.id}>
                <span><strong>{p.id}</strong> {p.title}</span>
                <Badge size="small" tone="info">{p.stage}</Badge>
              </li>
            ))}
          </ul>
        </Panel>
      </Grid>
      <Grid columns={{ mobile: 1, desktop: 2 }} gap="md">
        <Panel title={`Adoption by component (teams using it, of ${TEAMS})`} footer="Demonstration data. In production: code scanning of product repos + Figma library analytics.">
          <Stack gap="sm">
            {topAdoption.slice(0, 8).map((d) => (
              <Progress key={d.id} size="small" label={d.name} value={d.meta.adoption} max={TEAMS} showValue valueText={`${d.meta.adoption} teams`} />
            ))}
          </Stack>
        </Panel>
        <Panel title="Recent updates" flush>
          <ul className="docs-plain-list">
            {recent.map((d) => (
              <li key={d.id}>
                <span>
                  <Link href={`#/components/${d.id}`}>{d.name}</Link> <span className="atlas-text-secondary">v{d.version}</span>
                </span>
                <time className="atlas-text-secondary" dateTime={d.lastUpdated}>{d.lastUpdated}</time>
              </li>
            ))}
            <li>
              <span>Latest release: <strong>v{changelog[0].version}</strong> — {changelog[0].summary}</span>
            </li>
          </ul>
        </Panel>
      </Grid>
      <Panel title="Component inventory" flush actions={filtersActive ? <Button size="small" variant="ghost" onClick={reset}>Clear filters</Button> : undefined}>
        <div className="docs-inventory-filters">
          <SearchInput label="Search inventory" hideLabel size="small" placeholder="Search components" value={query} onChange={setQuery} fieldClassName="docs-grow" />
          <Select size="small" label="Category" hideLabel value={category} onChange={(e) => setCategory(e.target.value)} options={[{ value: 'all', label: 'All categories' }, ...categories.map((c) => ({ value: c, label: c }))]} />
          <Select size="small" label="Status" hideLabel value={status} onChange={(e) => setStatus(e.target.value)} options={[{ value: 'all', label: 'All statuses' }, ...['stable', 'experimental', 'deprecated', 'proposed'].map((s) => ({ value: s, label: s }))]} />
          <Select size="small" label="Documentation" hideLabel value={docs} onChange={(e) => setDocs(e.target.value)} options={[{ value: 'all', label: 'Any docs status' }, { value: 'complete', label: 'Docs complete' }, { value: 'partial', label: 'Docs partial' }, { value: 'missing', label: 'Docs missing' }]} />
          <Select size="small" label="Accessibility" hideLabel value={a11y} onChange={(e) => setA11y(e.target.value)} options={[{ value: 'all', label: 'Any a11y status' }, { value: 'passed', label: 'A11y passed' }, { value: 'in-review', label: 'A11y in review' }, { value: 'not-started', label: 'A11y not started' }]} />
        </div>
        <p className="atlas-visually-hidden" aria-live="polite">{filtered.length} components match</p>
        <Table<ComponentDoc>
          caption="Component inventory"
          hideCaption
          responsive="stack"
          density="compact"
          defaultSort={{ key: 'name', direction: 'ascending' }}
          rows={filtered}
          getRowId={(d) => d.id}
          emptyState={<EmptyState kind="no-results" size="compact" icon={<SearchX />} title="No components match these filters" action={<Button size="small" variant="outline" onClick={reset}>Clear filters</Button>} />}
          columns={[
            { key: 'name', header: 'Component', sortValue: (d) => d.name, render: (d) => <Link href={`#/components/${d.id}`} variant="standalone">{d.name}</Link> },
            { key: 'category', header: 'Category', sortValue: (d) => d.category },
            { key: 'version', header: 'Version', render: (d) => <code>{d.version}</code> },
            { key: 'status', header: 'Status', sortValue: (d) => d.status, render: (d) => <StatusBadge status={d.status} /> },
            { key: 'updated', header: 'Last updated', sortValue: (d) => d.lastUpdated, render: (d) => <time dateTime={d.lastUpdated}>{d.lastUpdated}</time> },
            { key: 'docs', header: 'Docs', sortValue: (d) => d.meta.docs, render: (d) => <Badge size="small" tone={docsTone[d.meta.docs]}>{d.meta.docs}</Badge> },
            { key: 'a11y', header: 'Accessibility', sortValue: (d) => d.meta.a11y, render: (d) => <Badge size="small" tone={a11yTone[d.meta.a11y]}>{d.meta.a11y}</Badge> },
            { key: 'owner', header: 'Owner', priority: 'low', render: (d) => d.owner },
          ]}
        />
      </Panel>
      <Alert tone="info" title="How these numbers would be produced in production">
        Lifecycle, version and docs status come from the registry in this repo. Adoption would come from a nightly scan of product repositories for <code>@atlas/design-system</code> imports plus Figma Library Analytics (inserts and detaches per component), joined by component name.
      </Alert>
    </div>
  );
}
