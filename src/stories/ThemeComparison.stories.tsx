import type { Meta, StoryObj } from '@storybook/react';
import { Alert, Badge, Button, Card, CardBody, CardFooter, CardHeader, Stack, Switch, TextInput } from '@/components';

const Sample = () => (
  <Card>
    <CardHeader title="Billing" subtitle="Pro plan · renews 1 March" />
    <CardBody>
      <Stack gap="md">
        <Stack direction="horizontal" gap="sm" wrap><Badge tone="success" dot>Active</Badge><Badge tone="brand">Annual</Badge><Badge tone="warning" variant="outline">48 / 50 seats</Badge></Stack>
        <TextInput label="Invoice email" defaultValue="finance@example.com" helperText="Invoices are sent here." />
        <Switch label="Email me before renewal" defaultChecked />
        <Alert tone="warning" title="Seat limit almost reached">Add seats before inviting more people.</Alert>
      </Stack>
    </CardBody>
    <CardFooter><Button variant="outline">Cancel</Button><Button>Save</Button></CardFooter>
  </Card>
);

const meta: Meta = {
  tags: ['autodocs'],
  title: 'Foundations/Theme comparison',
  parameters: { docs: { description: { component: 'The same components in a light and a dark subtree. Component tokens are emitted under `[data-theme]`, so a nested `data-theme="dark"` re-resolves the whole token chain, the same way a Figma frame set to the Dark mode does.' } } },
};
export default meta;

export const SideBySide: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))', gap: 'var(--atlas-space-stack-lg)' }}>
      {(['light', 'dark'] as const).map((t) => (
        <div key={t} data-theme={t} style={{ padding: 'var(--atlas-space-inset-xl)', background: 'var(--atlas-color-background-secondary)', borderRadius: 'var(--atlas-radius-container)' }}>
          <Sample />
        </div>
      ))}
    </div>
  ),
};
