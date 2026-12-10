import { useMemo, useState } from 'react';
import { Download, Plus, Trash2, Users, MoreHorizontal, Edit3, SearchX } from 'lucide-react';
import {
  Section, Stack, Grid, Card, CardHeader, CardBody, TextInput, Select, Textarea, Switch, RadioGroup, Radio, Checkbox, Button, ButtonGroup, Alert, Table, SearchInput, Badge, Avatar,
  DropdownMenu, IconButton, Pagination, EmptyState, ConfirmationDialog, useToast, Breadcrumb, Panel, Tabs, DataList, Drawer, Divider,
} from '@/components';
import { CodeBlock, DocSection, PageHeader, Prose } from '../docs-ui';

function SettingsForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const toast = useToast();
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const next: Record<string, string> = {};
        if (!String(data.get('name') ?? '').trim()) next.name = 'Enter a workspace name.';
        if (!/^[a-z0-9-]{3,}$/.test(String(data.get('slug') ?? ''))) next.slug = 'Use at least 3 lowercase letters, numbers or hyphens.';
        setErrors(next);
        setSubmitted(true);
        if (!Object.keys(next).length) toast.show({ tone: 'success', title: 'Workspace settings saved' });
      }}
    >
      <Stack gap="lg">
        {submitted && Object.keys(errors).length > 0 && (
          <Alert tone="error" title={`Fix ${Object.keys(errors).length} field${Object.keys(errors).length > 1 ? 's' : ''} to continue`} live="assertive">
            <ul className="docs-list">{Object.entries(errors).map(([k, v]) => <li key={k}><a href={`#pattern-${k}`} onClick={(e) => { e.preventDefault(); document.getElementById(`pattern-${k}`)?.focus(); }}>{v}</a></li>)}</ul>
          </Alert>
        )}
        <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
          <TextInput id="pattern-name" name="name" label="Workspace name" required error={errors.name} defaultValue="" />
          <TextInput id="pattern-slug" name="slug" label="URL slug" required suffix=".atlas.app" error={errors.slug} helperText="Lowercase letters, numbers and hyphens." />
        </Grid>
        <Select name="region" label="Data region" defaultValue="eu" options={[{ value: 'eu', label: 'Europe (Frankfurt)' }, { value: 'us', label: 'United States (Virginia)' }]} />
        <Textarea name="description" label="Description" showOptional showCount maxLength={160} />
        <RadioGroup label="Default member role" defaultValue="viewer" orientation="horizontal">
          <Radio value="viewer" label="Viewer" />
          <Radio value="editor" label="Editor" />
          <Radio value="admin" label="Admin" />
        </RadioGroup>
        <Divider spacing="none" />
        <Switch label="Require SSO for all members" description="Members without SSO will be signed out." labelPosition="start" />
        <Checkbox name="terms" label="I confirm I am authorised to change these settings" />
        <ButtonGroup aria-label="Form actions">
          <Button variant="outline" type="reset" onClick={() => { setErrors({}); setSubmitted(false); }}>Reset</Button>
          <Button type="submit">Save settings</Button>
        </ButtonGroup>
      </Stack>
    </form>
  );
}

interface Service { id: string; name: string; owner: string; env: 'Production' | 'Staging'; status: 'Healthy' | 'Degraded' | 'Down'; }
const all: Service[] = Array.from({ length: 23 }, (_, i) => ({
  id: `svc-${100 + i}`,
  name: ['payments-api', 'ledger', 'notifications', 'search', 'auth', 'billing-ui', 'reports'][i % 7] + (i > 6 ? `-${Math.floor(i / 7)}` : ''),
  owner: ['Priya Raman', 'Jonas Weber', 'Amara Okafor', 'Mei Lin'][i % 4],
  env: i % 3 === 0 ? 'Staging' : 'Production',
  status: i % 9 === 0 ? 'Down' : i % 5 === 0 ? 'Degraded' : 'Healthy',
}));
const tone = { Healthy: 'success', Degraded: 'warning', Down: 'error' } as const;

function DataPage() {
  const [rows, setRows] = useState(all);
  const [q, setQ] = useState('');
  const [env, setEnv] = useState('all');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [confirm, setConfirm] = useState(false);
  const [detail, setDetail] = useState<Service | null>(null);
  const toast = useToast();
  const filtered = useMemo(() => rows.filter((r) => (env === 'all' || r.env === env) && r.name.includes(q.toLowerCase())), [rows, q, env]);
  const size = 8;
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages);
  const slice = filtered.slice((current - 1) * size, current * size);
  return (
    <Stack gap="md">
      <Stack direction="horizontal" gap="sm" wrap collapseBelow="tablet">
        <SearchInput label="Search services" hideLabel placeholder="Search services" value={q} onChange={(v) => { setQ(v); setPage(1); }} fieldClassName="docs-grow" />
        <Select label="Environment" hideLabel value={env} onChange={(e) => { setEnv(e.target.value); setPage(1); }} options={[{ value: 'all', label: 'All environments' }, { value: 'Production', label: 'Production' }, { value: 'Staging', label: 'Staging' }]} />
        <Button variant="outline" leadingIcon={<Download />}>Export</Button>
        <Button leadingIcon={<Plus />}>New service</Button>
      </Stack>
      {selected.length > 0 && (
        <div className="docs-bulkbar" role="region" aria-label="Bulk actions">
          <span>{selected.length} selected</span>
          <Button size="small" variant="destructive" leadingIcon={<Trash2 />} onClick={() => setConfirm(true)}>Delete</Button>
          <Button size="small" variant="ghost" onClick={() => setSelected([])}>Clear selection</Button>
        </div>
      )}
      <Table<Service>
        caption="Services"
        hideCaption
        rows={slice}
        getRowId={(r) => r.id}
        selectable
        selected={selected}
        onSelectionChange={setSelected}
        responsive="stack"
        emptyState={<EmptyState kind="no-results" size="compact" icon={<SearchX />} title="No services found" description="Try another search or environment." />}
        columns={[
          { key: 'name', header: 'Service', sortValue: (r) => r.name, render: (r) => <Button variant="ghost" size="small" onClick={() => setDetail(r)}>{r.name}</Button> },
          { key: 'owner', header: 'Owner', priority: 'low', render: (r) => <Stack direction="horizontal" gap="sm"><Avatar name={r.owner} size="xsmall" decorative />{r.owner}</Stack> },
          { key: 'env', header: 'Environment', sortValue: (r) => r.env },
          { key: 'status', header: 'Status', sortValue: (r) => r.status, render: (r) => <Badge tone={tone[r.status]} dot>{r.status}</Badge> },
          { key: 'actions', header: 'Actions', align: 'end', render: (r) => <DropdownMenu align="end" trigger={<IconButton size="small" icon={<MoreHorizontal />} label={`Actions for ${r.name}`} />} items={[{ id: 'view', label: 'View details', onSelect: () => setDetail(r) }, { id: 'edit', label: 'Edit', icon: <Edit3 /> }, { id: 's', type: 'separator' }, { id: 'del', label: 'Delete', destructive: true, icon: <Trash2 />, onSelect: () => { setSelected([r.id]); setConfirm(true); } }]} /> },
        ]}
      />
      <Pagination totalPages={pages} page={current} onChange={setPage} totalItems={filtered.length} pageSize={size} />
      <ConfirmationDialog
        open={confirm}
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setRows((r) => r.filter((x) => !selected.includes(x.id)));
          toast.show({ tone: 'success', title: `${selected.length} service${selected.length > 1 ? 's' : ''} deleted` });
          setSelected([]);
          setConfirm(false);
        }}
        title={`Delete ${selected.length} service${selected.length > 1 ? 's' : ''}?`}
        description="Deployments and logs for the selected services will be permanently removed."
        confirmLabel="Delete"
      />
      <Drawer open={!!detail} onClose={() => setDetail(null)} title={detail?.name ?? ''} description={detail ? `${detail.env} · owned by ${detail.owner}` : undefined}>
        {detail && (
          <Tabs aria-label="Service detail" items={[
            { id: 'o', label: 'Overview', content: <DataList orientation="vertical" items={[{ label: 'Status', value: <Badge tone={tone[detail.status]} dot>{detail.status}</Badge> }, { label: 'Service ID', value: <code>{detail.id}</code> }, { label: 'Owner', value: detail.owner }]} /> },
            { id: 'a', label: 'Activity', content: <p>No recent activity.</p> },
          ]} />
        )}
      </Drawer>
    </Stack>
  );
}

export function Patterns() {
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Composition" title="Patterns" lead="Patterns are recommended compositions of components for recurring problems. They are documented and demonstrated, not shipped as monolithic components, so teams keep control of data and layout." />
      <DocSection title="Primitive, composite, pattern or page?">
        <Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="md">
          {[
            ['Primitive', 'One job, no domain knowledge. Highly configurable via typed props.', 'Button, TextInput, Badge, Stack'],
            ['Composite', 'Combines primitives into a reusable widget with shared behaviour.', 'SplitButton, Table, Modal, SearchInput'],
            ['Pattern', 'A documented recipe of composites for a recurring problem; content and data stay in the product.', 'Validated form, data table page, empty state'],
            ['Page-level', 'Product-owned layouts that assemble patterns with real data. Not part of the library.', 'Billing settings page, Service overview'],
          ].map(([t, b, e]) => (
            <Card key={t} padding="compact" variant="filled">
              <h3 className="atlas-text-heading-sm">{t}</h3>
              <p className="atlas-text-secondary">{b}</p>
              <p className="atlas-text-body-sm"><strong>e.g.</strong> {e}</p>
            </Card>
          ))}
        </Grid>
        <Prose><p><strong>Rule of thumb:</strong> promote something to the library only when three or more teams need it with the same behaviour. Before that, document it as a pattern.</p></Prose>
      </DocSection>
      <Section title="Pattern: validated settings form" description="FormField wiring, inline errors, error summary with links to fields, responsive two-column layout, success toast.">
        <Card><SettingsForm /></Card>
        <CodeBlock code={`<form noValidate onSubmit={validate}>
  {errors && <Alert tone="error" live="assertive" title="Fix 2 fields to continue">…links to fields…</Alert>}
  <Grid columns={{ mobile: 1, tablet: 2 }} gap="md">
    <TextInput label="Workspace name" required error={errors.name} />
    <TextInput label="URL slug" suffix=".atlas.app" error={errors.slug} />
  </Grid>
  <ButtonGroup aria-label="Form actions">…</ButtonGroup>
</form>`} label="Form pattern" />
      </Section>
      <Section title="Pattern: data table page" description="Toolbar with search and filters, bulk-action bar, row menu, confirmation, pagination, detail drawer. Resize to see the stacked mobile layout.">
        <Panel title="Services" actions={<Badge tone="info" icon={<Users />}>4 owners</Badge>}>
          <DataPage />
        </Panel>
      </Section>
      <Section title="Pattern: page header" description="Breadcrumb, title, description and actions in a Section header.">
        <Card>
          <Stack gap="md">
            <Breadcrumb items={[{ label: 'Projects', href: '#/patterns' }, { label: 'Atlas Billing', href: '#/patterns' }, { label: 'Settings' }]} />
            <Section title="Settings" description="Configure Atlas Billing." actions={<Button variant="outline">View audit log</Button>}>
              <Card variant="filled" padding="compact"><CardHeader title="General" /><CardBody>Page content…</CardBody></Card>
            </Section>
          </Stack>
        </Card>
      </Section>
    </div>
  );
}
