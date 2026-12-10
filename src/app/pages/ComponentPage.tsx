import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Badge, Button, Select, Switch, TextInput, Tabs, Stack, Panel, Alert, Link, Breadcrumb } from '@/components';
import { getDoc, defaultsOf, type ComponentDoc, type ControlValue } from '@/documentation/registry';
import { tokens } from '@/tokens/generated/tokens';
import { FIGMA_BUILT, FIGMA_FILE_URL } from '@/documentation/figma';
import { CodeBlock, DoDont, PageHeader, StatusBadge, KeyValueTable } from '../docs-ui';
import { NotFound } from './NotFound';

function Controls({ doc, values, onChange }: { doc: ComponentDoc; values: Record<string, ControlValue>; onChange: (name: string, v: ControlValue) => void }) {
  return (
    <form className="docs-controls" aria-label={`${doc.name} properties`} onSubmit={(e) => e.preventDefault()}>
      {doc.playground.controls.map((c) => {
        // Labels read as sentence case; the prop name itself is shown in the generated code below.
        const label = c.label ?? c.name.charAt(0).toUpperCase() + c.name.slice(1).replace(/([A-Z])/g, (m) => ' ' + m.toLowerCase());
        if (c.type === 'select')
          return <Select key={c.name} size="small" label={label} value={String(values[c.name])} onChange={(e) => onChange(c.name, e.target.value)} options={c.options.map((o) => ({ value: o, label: o }))} />;
        if (c.type === 'boolean') return <Switch key={c.name} label={label} checked={Boolean(values[c.name])} onChange={(v) => onChange(c.name, v)} />;
        if (c.type === 'number')
          return <TextInput key={c.name} size="small" type="number" label={label} min={c.min} max={c.max} value={String(values[c.name])} onChange={(e) => onChange(c.name, Number(e.target.value))} />;
        return <TextInput key={c.name} size="small" label={label} value={String(values[c.name])} onChange={(e) => onChange(c.name, e.target.value)} />;
      })}
    </form>
  );
}

function Playground({ doc }: { doc: ComponentDoc }) {
  const defaults = useMemo(() => defaultsOf(doc.playground.controls), [doc]);
  const [values, setValues] = useState(defaults);
  const [previewTheme, setPreviewTheme] = useState<'inherit' | 'light' | 'dark'>('inherit');
  const code = doc.playground.code(values);
  return (
    <div className="docs-playground">
      <div className="docs-playground__stage">
        <div className="docs-playground__toolbar">
          <span className="atlas-text-label-sm atlas-text-secondary">Preview</span>
          <Stack direction="horizontal" gap="sm">
            <Select
              size="small"
              label="Preview theme"
              hideLabel
              value={previewTheme}
              onChange={(e) => setPreviewTheme(e.target.value as never)}
              options={[
                { value: 'inherit', label: 'Theme: follow site' },
                { value: 'light', label: 'Theme: light' },
                { value: 'dark', label: 'Theme: dark' },
              ]}
            />
            <Button size="small" variant="ghost" leadingIcon={<RotateCcw />} onClick={() => setValues(defaults)}>
              Reset
            </Button>
          </Stack>
        </div>
        <div className="docs-playground__preview" data-theme={previewTheme === 'inherit' ? undefined : previewTheme}>
          {doc.playground.render(values)}
        </div>
      </div>
      <aside className="docs-playground__controls">
        <h2 className="atlas-text-label-md">Properties</h2>
        <Controls doc={doc} values={values} onChange={(name, v) => setValues((s) => ({ ...s, [name]: v }))} />
      </aside>
      <div className="docs-playground__code">
        <CodeBlock code={code} label={`${doc.name} React example`} />
      </div>
    </div>
  );
}

function TokenTab({ doc }: { doc: ComponentDoc }) {
  const list = tokens.filter((t) => doc.tokens.some((prefix) => t.name.startsWith(prefix)));
  if (!list.length) return <p>No dedicated tokens.</p>;
  return (
    <Stack gap="md">
      <p className="atlas-text-secondary">
        {list.length} tokens. Each component token aliases a semantic token, which aliases a primitive. Change the semantic layer and every component updates; change a component token to affect only {doc.name}.
      </p>
      <KeyValueTable
        caption={`${doc.name} design tokens`}
        head={['Token', 'CSS variable', 'References', 'Light', 'Dark']}
        rows={list.map((t) => [
          <code key="n">{t.name}</code>,
          <code key="v">{t.cssVar}</code>,
          t.references.length ? <code key="r">{t.references.join(', ')}</code> : '—',
          <TokenValue key="l" value={t.resolved.light} type={t.type} />,
          <TokenValue key="d" value={t.resolved.dark} type={t.type} />,
        ])}
      />
    </Stack>
  );
}

export function TokenValue({ value, type }: { value: string | number | undefined; type: string }) {
  if (type === 'color' && typeof value === 'string')
    return (
      <span className="docs-token-value">
        <span className="docs-swatch-chip" style={{ background: value }} aria-hidden="true" />
        <code>{value}</code>
      </span>
    );
  return <code>{String(value)}</code>;
}

export function ComponentPage({ id }: { id: string }) {
  const doc = getDoc(id);
  if (!doc) return <NotFound />;
  return (
    <div className="docs-page">
      <Breadcrumb items={[{ label: 'Components', href: '#/components' }, { label: doc.category, href: '#/components' }, { label: doc.name }]} />
      <PageHeader
        eyebrow={doc.category}
        title={doc.name}
        lead={doc.description}
        meta={
          <>
            <StatusBadge status={doc.status} />
            <Badge variant="outline">v{doc.version}</Badge>
            <Badge variant="outline">{doc.tier[0].toUpperCase() + doc.tier.slice(1)}</Badge>
            <Badge variant="outline">Owner: {doc.owner}</Badge>
          </>
        }
      />
      {doc.status === 'experimental' && (
        <Alert tone="warning" title="Experimental">
          The API may change in a minor release. Use in production only with the owning team’s agreement. See <Link href="#/governance/lifecycle">lifecycle</Link>.
        </Alert>
      )}
      {doc.deprecation && (
        <Alert tone="error" title={`Deprecated: use ${doc.deprecation.replacement}`}>
          {doc.deprecation.reason} Removal planned in v{doc.deprecation.removalVersion}.
        </Alert>
      )}
      <Playground key={doc.id} doc={doc} />
      <Tabs
        aria-label={`${doc.name} documentation`}
        items={[
          {
            id: 'usage',
            label: 'Usage',
            content: (
              <Stack gap="lg">
                <div className="docs-two-col">
                  <div>
                    <h3 className="atlas-text-heading-sm">When to use</h3>
                    <ul className="docs-list">{doc.whenToUse.map((w) => <li key={w}>{w}</li>)}</ul>
                  </div>
                  <div>
                    <h3 className="atlas-text-heading-sm">When not to use</h3>
                    <ul className="docs-list">{doc.whenNotToUse.map((w) => <li key={w}>{w}</li>)}</ul>
                  </div>
                </div>
                <DoDont dos={doc.dos} donts={doc.donts} />
                {doc.composedOf && (
                  <p>
                    <strong>Composed of:</strong> {doc.composedOf.join(', ')}
                  </p>
                )}
              </Stack>
            ),
          },
          {
            id: 'a11y',
            label: 'Accessibility',
            content: (
              <Stack gap="lg">
                {doc.accessibility.keyboard.length > 0 && (
                  <KeyValueTable caption="Keyboard interactions" head={['Keys', 'Action']} rows={doc.accessibility.keyboard.map((k) => [<kbd key="k">{k.keys}</kbd>, k.action])} />
                )}
                <ul className="docs-list">{doc.accessibility.notes.map((n) => <li key={n}>{n}</li>)}</ul>
                <p className="atlas-text-secondary">
                  Review status: <strong>{doc.meta.a11y}</strong>. Automated checks run in Storybook (axe) and unit tests; see the <Link href="#/accessibility">accessibility report</Link> for what was tested manually.
                </p>
              </Stack>
            ),
          },
          { id: 'tokens', label: 'Tokens', content: <TokenTab doc={doc} /> },
          {
            id: 'figma',
            label: 'Figma',
            content: (
              <Stack gap="md">
                {FIGMA_BUILT[doc.figma.componentSet] ? (
                  <Alert tone="success" title="Built in the Figma library">
                    {FIGMA_BUILT[doc.figma.componentSet]} variants, bound to Atlas variables. {FIGMA_FILE_URL && <Link href={FIGMA_FILE_URL} external>Open the Figma file</Link>}
                  </Alert>
                ) : (
                  <Alert tone="info" title="Specification only">This component set is specified here but not yet built in the Figma file.</Alert>
                )}
                <p>
                  Figma component set: <strong>{doc.figma.componentSet}</strong>. Property names are Title Case in Figma and camelCase in React; values map 1:1 (Figma <code>Primary</code> → React <code>"primary"</code>).
                </p>
                <KeyValueTable
                  caption="Figma property to React prop mapping"
                  head={['Figma property', 'Type', 'Values', 'React prop', 'Note']}
                  rows={doc.figma.properties.map((p) => [p.name, <Badge key="t" size="small" variant="outline">{p.type}</Badge>, p.values?.join(', ') ?? '—', <code key="r">{p.reactProp}</code>, p.note ?? ''])}
                />
                {doc.figma.nested && (
                  <p>
                    <strong>Nested components:</strong> {doc.figma.nested.join(' · ')}
                  </p>
                )}
              </Stack>
            ),
          },
          {
            id: 'api',
            label: 'API',
            content: (
              <Stack gap="md">
                <p className="atlas-text-secondary">Playground-exposed props. Full TypeScript interfaces (with JSDoc) are generated in Storybook’s Docs tab.</p>
                <KeyValueTable
                  caption={`${doc.name} props`}
                  head={['Prop', 'Type', 'Default']}
                  rows={doc.playground.controls.map((c) => [<code key="n">{c.name}</code>, <code key="t">{c.type === 'select' ? c.options.map((o) => `'${o}'`).join(' | ') : c.type === 'text' ? 'string | ReactNode' : c.type}</code>, <code key="d">{JSON.stringify(c.default)}</code>])}
                />
              </Stack>
            ),
          },
        ]}
      />
      <Panel title="Release information" headingLevel={2}>
        <p>
          Version {doc.version}, last updated <time dateTime={doc.lastUpdated}>{doc.lastUpdated}</time> (demonstration data). Changes are recorded in the <Link href="#/governance/changelog">changelog</Link>.
        </p>
      </Panel>
    </div>
  );
}
