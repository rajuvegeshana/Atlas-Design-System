import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import { Card, CardHeader, CardBody, Grid, SearchInput, Select, Stack, EmptyState, Badge, Section } from '@/components';
import { registry, categories } from '@/documentation/registry';
import { PageHeader, StatusBadge } from '../docs-ui';

export function ComponentsIndex() {
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState('all');
  const list = useMemo(
    () => registry.filter((d) => (tier === 'all' || d.tier === tier) && (d.name.toLowerCase().includes(query.toLowerCase()) || d.description.toLowerCase().includes(query.toLowerCase()))),
    [query, tier],
  );
  return (
    <div className="docs-page">
      <PageHeader eyebrow="Library" title="Components" lead={`${registry.length} components in six categories. Primitives are single-purpose building blocks; composites combine primitives; patterns encode a recommended solution to a recurring problem.`} />
      <Stack direction="horizontal" gap="md" wrap collapseBelow="tablet">
        <SearchInput label="Filter components" hideLabel placeholder="Filter components" value={query} onChange={setQuery} fieldClassName="docs-grow" />
        <Select label="Tier" hideLabel value={tier} onChange={(e) => setTier(e.target.value)} options={[{ value: 'all', label: 'All tiers' }, { value: 'primitive', label: 'Primitives' }, { value: 'composite', label: 'Composites' }, { value: 'pattern', label: 'Patterns' }]} />
      </Stack>
      <p className="atlas-visually-hidden" aria-live="polite">{list.length} components shown</p>
      {list.length === 0 && <EmptyState kind="no-results" icon={<SearchX />} title="No components match" description="Try a different term or tier." headingLevel={2} />}
      {categories.map((c) => {
        const items = list.filter((d) => d.category === c);
        if (!items.length) return null;
        return (
          <Section key={c} title={c} headingLevel={2}>
            <Grid as="ul" minItemWidth="var(--atlas-width-menu)">
              {items.map((d) => (
                <li key={d.id} style={{ display: 'flex' }}>
                  <Card interactive padding="compact" style={{ width: '100%' }}>
                    <CardHeader title={d.name} href={`#/components/${d.id}`} action={<StatusBadge status={d.status} />} />
                    <CardBody>{d.description}</CardBody>
                    <Stack direction="horizontal" gap="xs" wrap>
                      <Badge size="small" variant="outline">{d.tier}</Badge>
                      <Badge size="small" variant="outline">v{d.version}</Badge>
                    </Stack>
                  </Card>
                </li>
              ))}
            </Grid>
          </Section>
        );
      })}
    </div>
  );
}
