import { useState } from 'react';
import { FolderPlus, MoreHorizontal, Copy, SearchX } from 'lucide-react';
import { Card, CardHeader, CardBody, CardFooter, Badge, Avatar, AvatarGroup, Tooltip, IconButton, Table, DataList, Progress, Divider, EmptyState, Skeleton, Button, Link, Stack } from '@/components';
import type { ComponentDoc } from './types';

interface Member {
  id: string;
  name: string;
  role: string;
  team: string;
  status: 'Active' | 'Invited' | 'Suspended';
  lastActive: number;
}
const members: Member[] = [
  { id: 'u-104', name: 'Priya Raman', role: 'Admin', team: 'Platform', status: 'Active', lastActive: 1 },
  { id: 'u-221', name: 'Jonas Weber', role: 'Editor', team: 'Payments', status: 'Active', lastActive: 3 },
  { id: 'u-318', name: 'Amara Okafor', role: 'Viewer', team: 'Growth', status: 'Invited', lastActive: 12 },
  { id: 'u-402', name: 'Diego Santos', role: 'Editor', team: 'Platform', status: 'Suspended', lastActive: 40 },
  { id: 'u-517', name: 'Mei Lin', role: 'Admin', team: 'Security', status: 'Active', lastActive: 0 },
];
const statusTone = { Active: 'success', Invited: 'info', Suspended: 'error' } as const;

function TableDemo({ selectable, density, responsive, loading, empty }: { selectable: boolean; density: string; responsive: string; loading: boolean; empty: boolean }) {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <Table<Member>
      caption="Workspace members"
      columns={[
        { key: 'name', header: 'Name', sortValue: (r) => r.name, render: (r) => <Stack direction="horizontal" gap="sm"><Avatar name={r.name} size="small" decorative />{r.name}</Stack> },
        { key: 'role', header: 'Role', sortValue: (r) => r.role },
        { key: 'team', header: 'Team', priority: 'low' },
        { key: 'status', header: 'Status', render: (r) => <Badge tone={statusTone[r.status]} dot>{r.status}</Badge> },
        { key: 'lastActive', header: 'Last active', align: 'end', sortValue: (r) => r.lastActive, render: (r) => (r.lastActive === 0 ? 'Today' : `${r.lastActive}d ago`) },
      ]}
      rows={empty ? [] : members}
      getRowId={(r) => r.id}
      selectable={selectable}
      selected={selected}
      onSelectionChange={setSelected}
      density={density as never}
      responsive={responsive as never}
      loading={loading}
      emptyState={<EmptyState kind="no-results" size="compact" icon={<SearchX />} title="No members match your filters" description="Try removing a filter." />}
    />
  );
}

export const dataDisplayDocs: ComponentDoc[] = [
  {
    id: 'card',
    name: 'Card',
    category: 'Data display',
    tier: 'composite',
    status: 'stable',
    version: '2.5.0',
    lastUpdated: '2026-11-05',
    owner: 'Core Components',
    description: 'A container representing one object or topic: a project, a plan, a metric. Composes CardHeader, CardBody and CardFooter.',
    whenToUse: ['Collections of similar objects in a grid.', 'Summaries that link to a detail page.'],
    whenNotToUse: ['Framing a tool region on a dashboard: use Panel.', 'Single-column long-form content: use Section.'],
    dos: ['Use `interactive` + `href` on the title for clickable cards: the stretched link keeps the accessible name short.', 'Keep one primary action per card.'],
    donts: ["Don't nest cards inside cards; use the filled variant or Divider.", "Don't wrap a whole card in <a>; screen readers would read every word as the link name."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Focuses the title link, then any footer actions.' }], notes: ['Title is a real heading (h3 default; configurable).', 'Interactive cards show the focus ring on the whole card via :focus-within.'] },
    tokens: ['card.'],
    figma: { componentSet: 'Card', properties: [{ name: 'Variant', type: 'VARIANT', values: ['Outlined', 'Elevated', 'Filled'], reactProp: 'variant' }, { name: 'Padding', type: 'VARIANT', values: ['Default', 'Compact'], reactProp: 'padding' }, { name: 'Show header', type: 'BOOLEAN', reactProp: '<CardHeader />' }, { name: 'Title', type: 'TEXT', reactProp: 'CardHeader.title' }, { name: 'Subtitle', type: 'TEXT', reactProp: 'CardHeader.subtitle' }, { name: 'Show subtitle', type: 'BOOLEAN', reactProp: 'CardHeader.subtitle (presence)' }, { name: 'Body', type: 'TEXT', reactProp: '<CardBody>' }, { name: 'Show footer', type: 'BOOLEAN', reactProp: '<CardFooter />' }], nested: ['Button (footer actions)'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 13 },
    playground: {
      controls: [
        { name: 'variant', type: 'select', options: ['outlined', 'elevated', 'filled'], default: 'outlined' },
        { name: 'padding', type: 'select', options: ['default', 'compact', 'none'], default: 'default' },
        { name: 'interactive', type: 'boolean', default: false },
        { name: 'title', type: 'text', default: 'Payments API' },
        { name: 'footer', type: 'boolean', default: true },
      ],
      render: (p) => (
        <div style={{ maxWidth: 'var(--atlas-modal-width-small)' }}>
          <Card variant={p.variant as never} padding={p.padding as never} interactive={p.interactive as boolean}>
            <CardHeader
              title={String(p.title)}
              subtitle="Owned by Platform · Updated 2h ago"
              href={p.interactive ? '#card' : undefined}
              media={<Avatar name="Payments API" shape="square" />}
              action={p.interactive ? <Badge tone="success" dot>Healthy</Badge> : <IconButton icon={<MoreHorizontal />} label="Payments API actions" size="small" />}
            />
            <CardBody>Processes card and bank transfers for 14 markets. 99.98% uptime over the last 30 days.</CardBody>
            {p.footer && (
              <CardFooter>
                <Button size="small" variant="outline">View logs</Button>
                <Button size="small" variant="ghost">Settings</Button>
              </CardFooter>
            )}
          </Card>
        </div>
      ),
      code: (p) => `<Card variant="${p.variant}"${p.interactive ? ' interactive' : ''}>\n  <CardHeader\n    title="${p.title}"\n    subtitle="Owned by Platform · Updated 2h ago"${p.interactive ? '\n    href="/services/payments"' : ''}\n  />\n  <CardBody>Processes card and bank transfers…</CardBody>${p.footer ? '\n  <CardFooter>\n    <Button size="small" variant="outline">View logs</Button>\n  </CardFooter>' : ''}\n</Card>`,
    },
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '2.2.0',
    lastUpdated: '2026-10-11',
    owner: 'Core Components',
    description: 'A short label for status, category or count. Six tones × three variants, all from feedback and brand semantic tokens.',
    whenToUse: ['Object status in tables and cards (Active, Failed).', 'Counts next to navigation items.'],
    whenNotToUse: ['Interactive filters: use a Tag/Chip (proposed) or Checkbox.', 'Long messages: use Alert.'],
    dos: ['Keep labels to one or two words.', 'Use the same tone for the same meaning everywhere (status map in the content guide).'],
    donts: ["Don't rely on colour alone; the label must carry the meaning.", "Don't use solid badges for every status; reserve them for what needs attention."],
    accessibility: { keyboard: [], notes: ['Static text; not focusable.', 'Subtle variant text meets 4.5:1 against its tint in both themes.', 'The dot is decorative (aria-hidden).'] },
    tokens: ['badge.', 'color.feedback.'],
    figma: { componentSet: 'Badge', properties: [{ name: 'Tone', type: 'VARIANT', values: ['Neutral', 'Brand', 'Success', 'Warning', 'Error', 'Info'], reactProp: 'tone' }, { name: 'Variant', type: 'VARIANT', values: ['Subtle', 'Solid', 'Outline'], reactProp: 'variant' }, { name: 'Size', type: 'VARIANT', values: ['Small', 'Medium'], reactProp: 'size' }, { name: 'Dot', type: 'BOOLEAN', reactProp: 'dot' }, { name: 'Label', type: 'TEXT', reactProp: 'children' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 15 },
    playground: {
      controls: [
        { name: 'children', label: 'Label', type: 'text', default: 'Healthy' },
        { name: 'tone', type: 'select', options: ['neutral', 'brand', 'success', 'warning', 'error', 'info'], default: 'success' },
        { name: 'variant', type: 'select', options: ['subtle', 'solid', 'outline'], default: 'subtle' },
        { name: 'size', type: 'select', options: ['medium', 'small'], default: 'medium' },
        { name: 'dot', type: 'boolean', default: true },
      ],
      render: (p) => <Badge tone={p.tone as never} variant={p.variant as never} size={p.size as never} dot={p.dot as boolean}>{String(p.children)}</Badge>,
      code: (p) => `<Badge tone="${p.tone}"${p.variant !== 'subtle' ? ` variant="${p.variant}"` : ''}${p.size !== 'medium' ? ` size="${p.size}"` : ''}${p.dot ? ' dot' : ''}>\n  ${p.children}\n</Badge>`,
    },
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '1.4.0',
    lastUpdated: '2026-07-07',
    owner: 'Core Components',
    description: 'Represents a person or entity with an image, initials or icon fallback, plus optional presence status. AvatarGroup stacks several with overflow.',
    whenToUse: ['Next to names in lists, comments and headers.', 'To show collaborators (AvatarGroup).'],
    whenNotToUse: ['As the only identifier of a person in a table: show the name too.'],
    dos: ['Set `decorative` when the name is printed next to the avatar to avoid double announcement.'],
    donts: ["Don't use avatars for non-entities (use an icon)."],
    accessibility: { keyboard: [], notes: ['role="img" with the person name (+ status) as aria-label.', 'Image failure falls back to initials automatically.'] },
    tokens: ['avatar.'],
    figma: { componentSet: 'Avatar', properties: [{ name: 'Size', type: 'VARIANT', values: ['XSmall', 'Small', 'Medium', 'Large', 'XLarge'], reactProp: 'size' }, { name: 'Shape', type: 'VARIANT', values: ['Circle', 'Square'], reactProp: 'shape' }, { name: 'Initials', type: 'TEXT', reactProp: 'name (derived)' }, { name: 'Status', type: 'BOOLEAN', reactProp: 'status', note: 'Recolour the status dot fill for away / busy / offline. Images: apply an image fill to the instance.' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 10 },
    playground: {
      controls: [
        { name: 'name', type: 'text', default: 'Priya Raman' },
        { name: 'size', type: 'select', options: ['xsmall', 'small', 'medium', 'large', 'xlarge'], default: 'large' },
        { name: 'shape', type: 'select', options: ['circle', 'square'], default: 'circle' },
        { name: 'status', type: 'select', options: ['none', 'online', 'away', 'busy', 'offline'], default: 'online' },
        { name: 'group', label: 'Show AvatarGroup', type: 'boolean', default: false },
      ],
      render: (p) =>
        p.group ? (
          <AvatarGroup aria-label="Collaborators" max={3} size={p.size as never}>
            {['Priya Raman', 'Jonas Weber', 'Amara Okafor', 'Diego Santos', 'Mei Lin'].map((n) => (
              <Avatar key={n} name={n} size={p.size as never} />
            ))}
          </AvatarGroup>
        ) : (
          <Avatar name={String(p.name)} size={p.size as never} shape={p.shape as never} status={p.status === 'none' ? undefined : (p.status as never)} />
        ),
      code: (p) => (p.group ? `<AvatarGroup aria-label="Collaborators" max={3}>\n  {people.map((p) => <Avatar key={p.id} name={p.name} src={p.photo} />)}\n</AvatarGroup>` : `<Avatar name="${p.name}" size="${p.size}"${p.shape !== 'circle' ? ` shape="${p.shape}"` : ''}${p.status !== 'none' ? ` status="${p.status}"` : ''} />`),
    },
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '2.0.1',
    lastUpdated: '2026-09-23',
    owner: 'Core Components',
    description: 'A short supplementary label shown on hover and keyboard focus. Meets WCAG 1.4.13 (dismissible, hoverable, persistent).',
    whenToUse: ['Naming icon-only buttons for sighted mouse users.', 'Revealing a truncated value or keyboard shortcut.'],
    whenNotToUse: ['Essential information or instructions: show inline text.', 'Interactive content (links, buttons): use a Popover (proposed).', 'On touch-only surfaces, where hover does not exist.'],
    dos: ['Keep to a few words.', 'Attach to focusable elements only.'],
    donts: ["Don't repeat the visible label in the tooltip.", "Don't put tooltips on disabled buttons; explain why it is disabled inline instead."],
    accessibility: { keyboard: [{ keys: 'Tab (focus)', action: 'Shows the tooltip immediately.' }, { keys: 'Esc', action: 'Hides it without moving focus.' }], notes: ['role="tooltip" linked via aria-describedby, so the trigger keeps its own name.', 'Pointer can move onto the tooltip without it closing.'] },
    tokens: ['tooltip.'],
    figma: { componentSet: 'Tooltip', properties: [{ name: 'Placement', type: 'VARIANT', values: ['Top', 'Bottom', 'Start', 'End'], reactProp: 'placement' }, { name: 'Content', type: 'TEXT', reactProp: 'content' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 12 },
    playground: {
      controls: [
        { name: 'content', type: 'text', default: 'Copy API key' },
        { name: 'placement', type: 'select', options: ['top', 'bottom', 'start', 'end'], default: 'top' },
      ],
      render: (p) => (
        <div style={{ padding: 'var(--atlas-space-stack-xl)' }}>
          <Tooltip content={String(p.content)} placement={p.placement as never}>
            <IconButton icon={<Copy />} label="Copy API key" variant="outline" />
          </Tooltip>
        </div>
      ),
      code: (p) => `<Tooltip content="${p.content}"${p.placement !== 'top' ? ` placement="${p.placement}"` : ''}>\n  <IconButton icon={<Copy />} label="Copy API key" />\n</Tooltip>`,
    },
  },
  {
    id: 'table',
    name: 'Table',
    category: 'Data display',
    tier: 'composite',
    status: 'stable',
    version: '4.1.0',
    lastUpdated: '2026-12-01',
    owner: 'Data Experiences',
    description: 'Data table with sortable columns, row selection, density, loading and empty states, and two responsive strategies (scroll or stack).',
    whenToUse: ['Comparing records across several attributes.', 'Bulk actions on many records.'],
    whenNotToUse: ['Fewer than ~3 attributes: use a list.', 'Page layout: never use tables for layout.'],
    dos: ['Right-align numbers and use tabular figures (built in).', 'Mark low-priority columns so they can hide on mobile.', 'Always provide a caption (can be visually hidden).'],
    donts: ["Don't put more than one primary action per row; use a row DropdownMenu.", "Don't make whole rows clickable without a visible link in the row."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves through sort buttons, checkboxes and row controls.' }, { keys: 'Enter / Space', action: 'Sorts by the focused column header.' }], notes: ['Native table semantics with <caption> and scope="col".', 'Sorted column announces aria-sort="ascending|descending".', 'Scroll container is a focusable, labelled region so keyboard users can scroll it.', 'Stack mode keeps cell labels via data-label; tested with VoiceOver reading order (see Accessibility page for caveats).'] },
    tokens: ['table.'],
    figma: { componentSet: 'Table', properties: [{ name: 'Density', type: 'VARIANT', values: ['Default', 'Compact'], reactProp: 'density' }, { name: 'Selectable', type: 'BOOLEAN', reactProp: 'selectable' }, { name: 'State', type: 'VARIANT', values: ['Populated', 'Loading', 'Empty'], reactProp: 'loading / rows.length' }], nested: ['Table / Header Cell (Sort: Not sortable | Unsorted | Ascending | Descending, Density)', 'Table / Cell (Type: Text | Avatar | Badge | Action | Checkbox, Density, Selected)', 'Checkbox', 'Skeleton (Loading)', 'Empty State (Empty)'] },
    composedOf: ['Checkbox', 'Spinner', 'Empty State'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 11 },
    playground: {
      controls: [
        { name: 'selectable', type: 'boolean', default: true },
        { name: 'density', type: 'select', options: ['default', 'compact'], default: 'default' },
        { name: 'responsive', label: 'Mobile strategy', type: 'select', options: ['scroll', 'stack'], default: 'stack' },
        { name: 'loading', type: 'boolean', default: false },
        { name: 'empty', label: 'Empty', type: 'boolean', default: false },
      ],
      render: (p) => <TableDemo selectable={p.selectable as boolean} density={String(p.density)} responsive={String(p.responsive)} loading={p.loading as boolean} empty={p.empty as boolean} />,
      code: (p) => `<Table\n  caption="Workspace members"\n  columns={[\n    { key: 'name', header: 'Name', sortValue: (r) => r.name },\n    { key: 'team', header: 'Team', priority: 'low' },\n    { key: 'lastActive', header: 'Last active', align: 'end', sortValue: (r) => r.lastActive },\n  ]}\n  rows={members}\n  getRowId={(r) => r.id}${p.selectable ? '\n  selectable\n  selected={selected}\n  onSelectionChange={setSelected}' : ''}${p.density !== 'default' ? `\n  density="${p.density}"` : ''}\n  responsive="${p.responsive}"${p.loading ? '\n  loading' : ''}\n/>`,
    },
  },
  {
    id: 'data-list',
    name: 'Data List',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '1.2.0',
    lastUpdated: '2026-06-30',
    owner: 'Data Experiences',
    description: 'Key–value pairs for record details and metadata, rendered as a semantic description list.',
    whenToUse: ['Detail pages and drawers showing attributes of one record.'],
    whenNotToUse: ['Comparing many records: use Table.'],
    dos: ['Keep labels short and consistent across records.', 'Put copy/edit actions in the action slot.'],
    donts: ["Don't use it for editable forms; use FormField controls."],
    accessibility: { keyboard: [], notes: ['<dl>/<dt>/<dd> associate each label with its value for screen readers.'] },
    tokens: ['divider.'],
    figma: { componentSet: 'Data List', properties: [{ name: 'Orientation', type: 'VARIANT', values: ['Horizontal', 'Vertical'], reactProp: 'orientation' }, { name: 'Dividers', type: 'BOOLEAN', reactProp: 'dividers' }], nested: ['Data List / Row (Action: Boolean)'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 6 },
    playground: {
      controls: [
        { name: 'orientation', type: 'select', options: ['auto', 'horizontal', 'vertical'], default: 'auto' },
        { name: 'dividers', type: 'boolean', default: true },
      ],
      render: (p) => (
        <DataList
          orientation={p.orientation as never}
          dividers={p.dividers as boolean}
          items={[
            { label: 'Workspace ID', value: <code>ws_8f2a91c4</code>, action: <IconButton icon={<Copy />} label="Copy workspace ID" size="small" /> },
            { label: 'Plan', value: <Badge tone="brand">Enterprise</Badge> },
            { label: 'Data region', value: 'Europe (Frankfurt)' },
            { label: 'Created', value: '12 March 2024' },
          ]}
        />
      ),
      code: (p) => `<DataList\n  orientation="${p.orientation}"\n  items={[\n    { label: 'Workspace ID', value: 'ws_8f2a91c4', action: <CopyButton /> },\n    { label: 'Plan', value: <Badge tone="brand">Enterprise</Badge> },\n  ]}\n/>`,
    },
  },
  {
    id: 'progress',
    name: 'Progress',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '1.3.0',
    lastUpdated: '2026-08-15',
    owner: 'Core Components',
    description: 'Linear indicator for determinate progress (uploads, quotas, onboarding) or indeterminate activity.',
    whenToUse: ['Operations longer than ~1 second with known progress.', 'Usage against a quota.'],
    whenNotToUse: ['Short waits under a second: show nothing.', 'Waiting for a whole region to load: use Skeleton.'],
    dos: ['Provide valueText when a percentage is not meaningful ("3 of 8 steps").', 'Use warning/error tones for quota thresholds.'],
    donts: ["Don't animate progress backwards."],
    accessibility: { keyboard: [], notes: ['role="progressbar" with aria-valuenow/min/max (omitted when indeterminate).', 'Labelled by the visible label; hideLabel keeps it for AT.'] },
    tokens: ['progress.'],
    figma: { componentSet: 'Progress', properties: [{ name: 'Tone', type: 'VARIANT', values: ['Brand', 'Success', 'Warning', 'Error'], reactProp: 'tone' }, { name: 'Size', type: 'VARIANT', values: ['Small', 'Medium'], reactProp: 'size' }, { name: 'Indeterminate', type: 'VARIANT', values: ['False', 'True'], reactProp: 'value === undefined', note: 'A variant, not a boolean, because the fill geometry changes.' }, { name: 'Show value', type: 'BOOLEAN', reactProp: 'showValue' }, { name: 'Label', type: 'TEXT', reactProp: 'label' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 8 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Storage used' },
        { name: 'value', type: 'number', default: 68, min: 0, max: 100 },
        { name: 'indeterminate', type: 'boolean', default: false },
        { name: 'tone', type: 'select', options: ['brand', 'success', 'warning', 'error'], default: 'brand' },
        { name: 'size', type: 'select', options: ['medium', 'small'], default: 'medium' },
        { name: 'showValue', label: 'Show value', type: 'boolean', default: true },
      ],
      render: (p) => <Progress label={String(p.label)} value={p.indeterminate ? undefined : Number(p.value)} tone={p.tone as never} size={p.size as never} showValue={p.showValue as boolean} helperText="68 GB of 100 GB" />,
      code: (p) => `<Progress\n  label="${p.label}"${p.indeterminate ? '' : `\n  value={${p.value}}`}${p.tone !== 'brand' ? `\n  tone="${p.tone}"` : ''}${p.showValue ? '\n  showValue' : ''}\n/>`,
    },
  },
  {
    id: 'divider',
    name: 'Divider',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '1.0.4',
    lastUpdated: '2026-03-18',
    owner: 'Core Components',
    description: 'A thin rule separating groups of content, optionally with a centred label.',
    whenToUse: ['When adjacent groups would otherwise visually merge.'],
    whenNotToUse: ['When spacing alone separates groups clearly (prefer whitespace).'],
    dos: ['Use the spacing prop instead of adding margins.'],
    donts: ["Don't stack dividers with borders of containers."],
    accessibility: { keyboard: [], notes: ['Decorative by default (aria-hidden). Set decorative={false} to expose role="separator".'] },
    tokens: ['divider.'],
    figma: { componentSet: 'Divider', properties: [{ name: 'Orientation', type: 'VARIANT', values: ['Horizontal', 'Vertical'], reactProp: 'orientation' }, { name: 'Label', type: 'VARIANT', values: ['False', 'True'], reactProp: 'label (presence)', note: 'Horizontal only.' }, { name: 'Label text', type: 'TEXT', reactProp: 'label' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 14 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'or' },
        { name: 'spacing', type: 'select', options: ['sm', 'md', 'lg', 'none'], default: 'md' },
      ],
      render: (p) => (
        <div>
          <Button fullWidth variant="outline">Continue with SSO</Button>
          <Divider label={String(p.label) || undefined} spacing={p.spacing as never} />
          <Button fullWidth>Continue with email</Button>
        </div>
      ),
      code: (p) => `<Divider${p.label ? ` label="${p.label}"` : ''}${p.spacing !== 'md' ? ` spacing="${p.spacing}"` : ''} />`,
    },
  },
  {
    id: 'empty-state',
    name: 'Empty State',
    category: 'Data display',
    tier: 'pattern',
    status: 'stable',
    version: '1.5.0',
    lastUpdated: '2026-10-09',
    owner: 'Content Design',
    description: 'Explains why a region is empty and what to do next, for first use, no results and load errors.',
    whenToUse: ['Any list, table or page that can have zero items.'],
    whenNotToUse: ['While loading: use Skeleton.'],
    dos: ['Lead with what the user can do, not with what is missing.', 'Offer one primary action.'],
    donts: ["Don't blame the user in no-results states.", "Don't use playful illustrations in error states."],
    accessibility: { keyboard: [], notes: ['Title is a real heading; level configurable to fit the outline.', 'Icon is decorative.'] },
    tokens: ['color.background.tertiary'],
    figma: { componentSet: 'Empty State', properties: [{ name: 'Kind', type: 'VARIANT', values: ['First use', 'No results', 'Error'], reactProp: 'kind' }, { name: 'Size', type: 'VARIANT', values: ['Default', 'Compact'], reactProp: 'size' }, { name: 'Action', type: 'BOOLEAN', reactProp: 'action' }], nested: ['Title, description and icon differ per Kind; edit the text or swap the Icon layer on the instance'] },
    composedOf: ['Button', 'Link'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 9 },
    playground: {
      controls: [
        { name: 'kind', type: 'select', options: ['first-use', 'no-results', 'error'], default: 'first-use' },
        { name: 'title', type: 'text', default: 'Create your first project' },
        { name: 'description', type: 'text', default: 'Projects group your services, environments and team access.' },
        { name: 'size', type: 'select', options: ['default', 'compact'], default: 'default' },
      ],
      render: (p) => (
        <EmptyState
          kind={p.kind as never}
          size={p.size as never}
          icon={<FolderPlus />}
          title={String(p.title)}
          description={String(p.description)}
          action={<Button leadingIcon={<FolderPlus />}>New project</Button>}
          secondaryAction={<Link href="#docs" variant="standalone" onClick={(e) => e.preventDefault()}>Read the guide</Link>}
        />
      ),
      code: (p) => `<EmptyState\n  kind="${p.kind}"\n  icon={<FolderPlus />}\n  title="${p.title}"\n  description="${p.description}"\n  action={<Button>New project</Button>}\n/>`,
    },
  },
  {
    id: 'skeleton',
    name: 'Skeleton Loader',
    category: 'Data display',
    tier: 'primitive',
    status: 'stable',
    version: '1.1.0',
    lastUpdated: '2026-05-27',
    owner: 'Core Components',
    description: 'Placeholder shapes that mirror the layout of loading content to reduce perceived wait and layout shift.',
    whenToUse: ['Initial load of cards, lists and detail pages.'],
    whenNotToUse: ['Actions in progress: use Button loading or Progress.'],
    dos: ['Match the real layout closely.', 'Set aria-busy on the container and announce completion once.'],
    donts: ["Don't show skeletons for more than a few seconds; show an error/empty state after a timeout."],
    accessibility: { keyboard: [], notes: ['aria-hidden: skeletons are not announced.', 'Shimmer is disabled under prefers-reduced-motion.'] },
    tokens: ['skeleton.'],
    figma: { componentSet: 'Skeleton', properties: [{ name: 'Shape', type: 'VARIANT', values: ['Text', 'Rectangle', 'Circle'], reactProp: 'shape' }, { name: 'Lines', type: 'VARIANT', values: ['1', '2', '3'], reactProp: 'lines' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 7 },
    playground: {
      controls: [{ name: 'lines', type: 'number', default: 3, min: 1, max: 6 }],
      render: (p) => (
        <Card>
          <Stack direction="horizontal" gap="md">
            <Skeleton shape="circle" />
            <Skeleton width="40%" />
          </Stack>
          <Skeleton lines={Number(p.lines)} />
          <Skeleton shape="rectangle" />
        </Card>
      ),
      code: (p) => `<div aria-busy="true">\n  <Skeleton shape="circle" />\n  <Skeleton lines={${p.lines}} />\n  <Skeleton shape="rectangle" />\n</div>`,
    },
  },
];
