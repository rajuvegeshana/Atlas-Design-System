import { ArrowRight, Coins, Component, Figma, Gauge, Scale, Sparkles, Accessibility, Palette } from 'lucide-react';
import { Card, CardHeader, CardBody, Grid, Button, Stack, Badge, Section } from '@/components';
import { registry } from '@/documentation/registry';
import { tokens } from '@/tokens/generated/tokens';
import { navigate } from '../router';
import { PageHeader, Prose } from '../docs-ui';

const tiles = [
  { icon: <Palette />, title: 'Foundations', body: 'Colour, type, spacing, elevation, motion and breakpoints, with the reasoning behind every scale.', path: '/foundations/colors' },
  { icon: <Coins />, title: 'Design tokens', body: 'A three-layer token architecture (primitive → semantic → component) with light/dark and responsive modes.', path: '/tokens' },
  { icon: <Component />, title: 'Components', body: 'Interactive playground for every component: variants, states, tokens, accessibility and Figma mapping.', path: '/components' },
  { icon: <Figma />, title: 'Figma mapping', body: 'How variable collections, component sets and properties line up with the React API.', path: '/figma' },
  { icon: <Accessibility />, title: 'Accessibility', body: 'WCAG 2.2 AA approach, what was tested, how, and the known gaps.', path: '/accessibility' },
  { icon: <Scale />, title: 'Governance', body: 'Contribution, versioning, deprecation, review checklists, release process and ownership.', path: '/governance/contribution' },
  { icon: <Gauge />, title: 'System dashboard', body: 'Inventory, lifecycle status, documentation and accessibility coverage, adoption.', path: '/dashboard' },
  { icon: <Sparkles />, title: 'AI-assisted ops', body: 'Prompt templates and rule-based audits for documentation, naming, duplication and migration.', path: '/ai-ops' },
];

export function Home() {
  const counts = {
    components: registry.length,
    stable: registry.filter((d) => d.status === 'stable').length,
    tokens: tokens.length,
  };
  return (
    <div className="docs-page">
      <PageHeader
        eyebrow="Atlas Design System"
        title="One language for every product surface"
        lead="Atlas gives product teams a shared set of foundations, tokens and accessible React components, with a Figma library generated from the same tokens, so design and code describe the same thing with the same words."
        meta={
          <>
            <Badge tone="brand">{counts.components} components</Badge>
            <Badge tone="success">{counts.stable} stable</Badge>
            <Badge>{counts.tokens} tokens</Badge>
            <Badge>Light + dark</Badge>
          </>
        }
      />
      <Stack direction="horizontal" gap="sm" wrap>
        <Button trailingIcon={<ArrowRight />} onClick={() => navigate('/getting-started')}>Get started</Button>
        <Button variant="outline" onClick={() => navigate('/components/button')}>Open the playground</Button>
      </Stack>
      <Section title="Explore the system" headingLevel={2}>
        <Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }} as="ul">
          {tiles.map((t) => (
            <li key={t.title} style={{ display: 'flex' }}>
              <Card interactive style={{ width: '100%' }}>
                <CardHeader title={t.title} href={`#${t.path}`} media={<span className="docs-tile-icon" aria-hidden="true">{t.icon}</span>} />
                <CardBody>{t.body}</CardBody>
              </Card>
            </li>
          ))}
        </Grid>
      </Section>
      <Section title="Principles" headingLevel={2}>
        <Grid columns={{ mobile: 1, tablet: 2, desktop: 4 }}>
          {[
            ['Clarity over decoration', 'Hierarchy comes from type, space and contrast, not gradients or ornament. Every visual decision must help someone complete a task.'],
            ['Accessible by default', 'Keyboard, screen reader, contrast and reduced-motion support are built into the primitives so teams inherit them for free.'],
            ['Tokens, not values', 'Components never contain raw values. A decision is made once, in a token, and flows everywhere.'],
            ['Design equals code', 'Figma properties and React props share names and values. If it exists in one, it exists in the other.'],
          ].map(([title, body]) => (
            <Card key={title} variant="filled" padding="compact">
              <h3 className="atlas-text-heading-sm">{title}</h3>
              <p className="atlas-text-secondary">{body}</p>
            </Card>
          ))}
        </Grid>
      </Section>
      <Prose>
        <p className="atlas-text-secondary">
          Metrics shown on this site (adoption, last updated, team names) are <strong>demonstration data</strong> for the management views. Component counts and token counts are computed from the actual source.
        </p>
      </Prose>
    </div>
  );
}
