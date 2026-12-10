import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SearchInput, Select, Stack, Tabs, Badge, Pagination, Card, Grid, Alert } from '@/components';
import { tokens, type TokenRecord } from '@/tokens/generated/tokens';
import { CodeBlock, DocSection, KeyValueTable, PageHeader, Prose } from '../docs-ui';
import { TokenValue } from './ComponentPage';

const byName = new Map(tokens.map((t) => [t.name, t]));

/** Follow single-alias references down to the primitive. */
export function aliasChain(name: string): TokenRecord[] {
  const chain: TokenRecord[] = [];
  let current = byName.get(name);
  while (current) {
    chain.push(current);
    current = current.references.length === 1 && String(current.value).trim() === `{${current.references[0]}}` ? byName.get(current.references[0]) : undefined;
  }
  return chain;
}

function Chain({ name }: { name: string }) {
  const chain = aliasChain(name);
  return (
    <ol className="docs-chain" aria-label={`Alias chain for ${name}`}>
      {chain.map((t, i) => (
        <li key={t.name} className="docs-chain__step">
          <Badge size="small" tone={t.layer === 'component' ? 'brand' : t.layer === 'semantic' ? 'info' : 'neutral'}>{t.layer}</Badge>
          <code>{t.name}</code>
          {i === chain.length - 1 && <TokenValue value={t.resolved.light} type={t.type} />}
          {i < chain.length - 1 && <ArrowRight aria-hidden="true" className="docs-chain__arrow" />}
        </li>
      ))}
    </ol>
  );
}

const PAGE = 25;
function Explorer() {
  const [query, setQuery] = useState('');
  const [layer, setLayer] = useState('all');
  const [type, setType] = useState('all');
  const [page, setPage] = useState(1);
  const types = useMemo(() => Array.from(new Set(tokens.map((t) => t.type))).sort(), []);
  const list = useMemo(
    () => tokens.filter((t) => (layer === 'all' || t.layer === layer) && (type === 'all' || t.type === type) && (t.name.includes(query.toLowerCase()) || t.cssVar.includes(query.toLowerCase()))),
    [query, layer, type],
  );
  const pages = Math.max(1, Math.ceil(list.length / PAGE));
  const current = Math.min(page, pages);
  const slice = list.slice((current - 1) * PAGE, current * PAGE);
  return (
    <Stack gap="md">
      <Stack direction="horizontal" gap="md" wrap collapseBelow="tablet">
        <SearchInput label="Search tokens" hideLabel placeholder="Search by name or CSS variable" value={query} onChange={(v) => { setQuery(v); setPage(1); }} fieldClassName="docs-grow" />
        <Select label="Layer" hideLabel value={layer} onChange={(e) => { setLayer(e.target.value); setPage(1); }} options={[{ value: 'all', label: 'All layers' }, { value: 'primitive', label: 'Primitive' }, { value: 'semantic', label: 'Semantic' }, { value: 'component', label: 'Component' }]} />
        <Select label="Type" hideLabel value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} options={[{ value: 'all', label: 'All types' }, ...types.map((t) => ({ value: t, label: t }))]} />
      </Stack>
      <KeyValueTable
        caption="Token explorer"
        head={['Token', 'Layer', 'CSS variable', 'Light', 'Dark']}
        rows={slice.map((t) => [
          <span key="n" className="docs-token-name"><code>{t.name}</code>{t.description && <span className="atlas-text-secondary">{t.description}</span>}</span>,
          <Badge key="l" size="small" tone={t.layer === 'component' ? 'brand' : t.layer === 'semantic' ? 'info' : 'neutral'}>{t.layer}</Badge>,
          <code key="c">{t.cssVar}</code>,
          <TokenValue key="v" value={t.modes ? `${t.modes.mobile} / ${t.modes.tablet} / ${t.modes.desktop}` : t.resolved.light} type={t.type} />,
          <TokenValue key="d" value={t.resolved.dark} type={t.type} />,
        ])}
      />
      <Pagination totalPages={pages} page={current} onChange={setPage} totalItems={list.length} pageSize={PAGE} />
    </Stack>
  );
}

export function Tokens() {
  const count = (l: string) => tokens.filter((t) => t.layer === l).length;
  return (
    <div className="docs-page">
      <PageHeader eyebrow="System" title="Design tokens" lead="Every visual decision in Atlas is a token. Tokens are authored once in W3C Design Token format and compiled to CSS custom properties, TypeScript metadata and a Figma-variables payload." />
      <Grid columns={{ mobile: 1, tablet: 3 }} gap="md">
        {[
          ['primitive', 'Layer 1: Primitives', 'Raw, context-free values: the palette, the spacing scale, type sizes. Answers “what values exist?”', 'color.blue.600 · spacing.16 · radius.medium'],
          ['semantic', 'Layer 2: Semantic', 'Purpose-based aliases with light/dark and responsive modes. Answers “what is this value for?”', 'color.action.primary.default · space.inset.lg'],
          ['component', 'Layer 3: Component', 'Component-scoped aliases to semantic tokens. Answers “which value does this part use?”', 'button.primary.background · input.border.focus'],
        ].map(([l, title, body, ex]) => (
          <Card key={l} padding="compact">
            <Stack direction="horizontal" justify="between"><h2 className="atlas-text-heading-sm">{title}</h2><Badge>{count(l)}</Badge></Stack>
            <p className="atlas-text-secondary">{body}</p>
            <code className="docs-small-code">{ex}</code>
          </Card>
        ))}
      </Grid>
      <Tabs
        aria-label="Token documentation"
        items={[
          { id: 'explorer', label: 'Explorer', content: <Explorer /> },
          {
            id: 'propagation',
            label: 'How changes propagate',
            content: (
              <Stack gap="lg">
                <Prose>
                  <p>Aliases are preserved all the way to CSS, so the browser resolves the chain at runtime. That is what makes theming and rebranding cheap:</p>
                  <ul>
                    <li><strong>Change a primitive</strong> (e.g. tune <code>color.blue.600</code>): every semantic and component token that aliases it updates. Affects the brand everywhere.</li>
                    <li><strong>Change a semantic token</strong> (e.g. point <code>color.action.primary.default</code> at <code>blue.700</code>): every primary action in every component updates; nothing else does.</li>
                    <li><strong>Change a component token</strong> (e.g. <code>button.radius</code>): only Button and the components that compose it (IconButton, SplitButton) change.</li>
                    <li><strong>Switch theme</strong>: <code>[data-theme='dark']</code> redefines only the 75 semantic colour tokens. Component tokens re-resolve automatically.</li>
                  </ul>
                </Prose>
                <h3 className="atlas-text-heading-sm">Example chains</h3>
                <Chain name="button.primary.background" />
                <Chain name="input.border.focus" />
                <Chain name="card.padding" />
                <Chain name="tabs.indicator" />
                <h3 className="atlas-text-heading-sm">Generated CSS</h3>
                <CodeBlock language="css" label="Generated CSS" code={`:root {\n  --atlas-color-blue-600: #2944D6;                                          /* primitive */\n  --atlas-color-action-primary-default: var(--atlas-color-blue-600);        /* semantic (light) */\n}\n[data-theme='dark'] {\n  --atlas-color-action-primary-default: var(--atlas-color-blue-500);        /* semantic (dark) */\n}\n:root, [data-theme] {\n  --atlas-button-primary-background: var(--atlas-color-action-primary-default); /* component */\n}\n.atlas-button--primary { --_bg: var(--atlas-button-primary-background); }`} />
              </Stack>
            ),
          },
          {
            id: 'rules',
            label: 'Rules & validation',
            content: (
              <Stack gap="md">
                <Prose>
                  <p><code>npm run tokens</code> fails the build when a rule is broken, so mistakes are caught in CI, not in review:</p>
                </Prose>
                <KeyValueTable
                  caption="Token build rules"
                  head={['Rule', 'Why']}
                  rows={[
                    ['Component tokens may only alias semantic tokens', 'Keeps themes working: a component that points at a primitive would ignore dark mode.'],
                    ['Semantic tokens may only alias primitives or other semantic tokens', 'Prevents upward dependencies and circular chains.'],
                    ['No raw values above Layer 1 (except keywords like transparent)', 'Every value has exactly one home.'],
                    ['Every light semantic token must exist in dark (and vice versa)', 'Theme parity: no token silently falls back to light in dark mode.'],
                    ['Token names must be unique across all files', 'Avoids last-write-wins surprises.'],
                    ['Aliases must resolve; cycles are rejected', 'Broken references fail fast.'],
                  ]}
                />
                <Alert tone="info" title="Additional audits">
                  <code>npm run lint:tokens</code> reports duplicate primitive values and unused tokens; <code>npm run lint:styles</code> fails on hex, rgb() or raw pixel values in component CSS. See the QA section of the README for current results.
                </Alert>
              </Stack>
            ),
          },
          {
            id: 'export',
            label: 'Export & Figma',
            content: (
              <Stack gap="md">
                <Prose>
                  <p>Source files live in <code>/tokens</code> in DTCG format (<code>$value</code>, <code>$type</code>, <code>$description</code>, <code>{'{alias}'}</code>), readable by Style Dictionary v4 and Tokens Studio. The build writes:</p>
                </Prose>
                <KeyValueTable
                  caption="Token build outputs"
                  head={['Output', 'Consumer']}
                  rows={[
                    [<code key="a">src/tokens/generated/tokens.css</code>, 'Components and product CSS'],
                    [<code key="b">src/tokens/generated/tokens.ts</code>, 'This portal (inspector, explorer), tests, JS consumers'],
                    [<code key="c">tokens/build/figma-variables.json</code>, 'Figma variables sync: collections Primitives, Semantic (Light/Dark), Layout (Mobile/Tablet/Desktop), Component'],
                    [<code key="d">tokens/build/tokens.resolved.json</code>, 'Native platforms, analytics, diffing between releases'],
                  ]}
                />
                <CodeBlock language="json" label="Source token example" code={`// tokens/component/button.json\n{\n  "button": {\n    "primary": {\n      "background": { "$type": "color", "$value": "{color.action.primary.default}" }\n    },\n    "radius": { "$type": "dimension", "$value": "{radius.control}" }\n  }\n}`} />
              </Stack>
            ),
          },
        ]}
      />
      <DocSection title="Naming convention">
        <KeyValueTable
          caption="Token naming anatomy"
          head={['Segment', 'Examples', 'Notes']}
          rows={[
            ['Category', 'color, space, radius, typography, motion, elevation', 'What kind of value'],
            ['Concept / role', 'background, text, border, action, feedback, inset, stack', 'What it is for (semantic) or which component (component layer)'],
            ['Variant', 'primary, secondary, success, error', 'Which flavour'],
            ['State / scale', 'default, hover, active, sm, md, lg', 'Always last'],
          ]}
        />
      </DocSection>
    </div>
  );
}
