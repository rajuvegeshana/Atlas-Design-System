import { useState } from 'react';
import { MoreHorizontal, LayoutDashboard, Boxes, Settings, Users, Bell, Filter } from 'lucide-react';
import { Tabs, Breadcrumb, Pagination, SidebarNav, DropdownMenu, NavigationMenu, Button, IconButton, Badge, Container, Stack, Grid, GridItem, Section, Panel, Card, CardBody, Table } from '@/components';
import type { ComponentDoc } from './types';
import { sampleRowActions } from './actions';

const demoBox = (label: string) => (
  <div style={{ padding: 'var(--atlas-space-inset-md)', background: 'var(--atlas-color-background-selected)', color: 'var(--atlas-color-text-selected)', borderRadius: 'var(--atlas-radius-control)', textAlign: 'center', fontWeight: 'var(--atlas-typography-label-md-font-weight)' as never }}>{label}</div>
);

function SidebarDemo({ collapsed }: { collapsed: boolean }) {
  const [active, setActive] = useState('overview');
  return (
    <div style={{ height: 'calc(var(--atlas-width-overlay-sm) - var(--atlas-space-stack-xl))', border: 'var(--atlas-border-width-default) solid var(--atlas-color-border-default)', borderRadius: 'var(--atlas-radius-container)', overflow: 'hidden', display: 'inline-flex' }}>
      <SidebarNav
        collapsed={collapsed}
        activeId={active}
        onNavigate={(item, e) => {
          e.preventDefault();
          setActive(item.id);
        }}
        sections={[
          { id: 'main', items: [{ id: 'overview', label: 'Overview', icon: <LayoutDashboard /> }, { id: 'services', label: 'Services', icon: <Boxes />, badge: <Badge size="small">12</Badge> }, { id: 'members', label: 'Members', icon: <Users /> }] },
          { id: 'settings', title: 'Settings', items: [{ id: 'config', label: 'Configuration', icon: <Settings />, children: [{ id: 'general', label: 'General' }, { id: 'security', label: 'Security' }, { id: 'branding', label: 'Branding' }] }, { id: 'alerts', label: 'Alerts', icon: <Bell /> }] },
        ]}
      />
    </div>
  );
}

const navTabsA11y = {
  keyboard: [
    { keys: 'Tab', action: 'Moves focus into the tab list (selected tab), then to the panel.' },
    { keys: '← / →', action: 'Moves between tabs (and selects them in automatic mode).' },
    { keys: 'Home / End', action: 'First / last tab.' },
    { keys: 'Enter / Space', action: 'Selects the focused tab (manual mode).' },
  ],
  notes: ['tablist / tab / tabpanel roles with aria-selected, aria-controls and aria-labelledby.', 'Roving tabindex: only the selected tab is in the tab order.', 'Panels are focusable so content without interactive elements is reachable.'],
};

export const navigationDocs: ComponentDoc[] = [
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    tier: 'composite',
    status: 'stable',
    version: '3.1.0',
    lastUpdated: '2026-11-02',
    owner: 'Core Components',
    description: 'Switches between peer views of the same object without leaving the page. Line and contained variants; automatic or manual activation.',
    whenToUse: ['Organising related content of one object (Overview, Activity, Settings).'],
    whenNotToUse: ['Sequential steps: use a Stepper (proposed).', 'Navigating between pages: use SidebarNav or NavigationMenu.'],
    dos: ['Keep labels to one or two words.', 'Use manual activation when panels are expensive to render.'],
    donts: ["Don't nest tabs within tabs.", "Don't use more than ~7 tabs; overflow scrolls horizontally on mobile."],
    accessibility: navTabsA11y,
    tokens: ['tabs.'],
    figma: { componentSet: 'Tabs', properties: [{ name: 'Variant', type: 'VARIANT', values: ['Line', 'Contained'], reactProp: 'variant', note: 'Fitted is done by setting the Tab instances to Fill width rather than a property.' }], nested: ['Tab (Variant: Line|Contained, Selected: True|False, State: Default|Hover|Focus|Disabled, Label: Text, Icon: Boolean + Icon glyph swap, Count: Boolean + Count value: Text)'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 13 },
    playground: {
      controls: [
        { name: 'variant', type: 'select', options: ['line', 'contained'], default: 'line' },
        { name: 'activation', type: 'select', options: ['automatic', 'manual'], default: 'automatic' },
        { name: 'fitted', type: 'boolean', default: false },
      ],
      render: (p) => (
        <Tabs
          aria-label="Service details"
          variant={p.variant as never}
          activation={p.activation as never}
          fitted={p.fitted as boolean}
          items={[
            { id: 'overview', label: 'Overview', content: <p>Request volume, latency and error rate for the last 24 hours.</p> },
            { id: 'deployments', label: 'Deployments', count: 4, content: <p>4 deployments this week. Last deployed 2 hours ago by Mei Lin.</p> },
            { id: 'logs', label: 'Logs', content: <p>Streaming logs from 3 instances.</p> },
            { id: 'settings', label: 'Settings', disabled: true, content: null },
          ]}
        />
      ),
      code: (p) => `<Tabs\n  aria-label="Service details"${p.variant !== 'line' ? `\n  variant="${p.variant}"` : ''}${p.activation !== 'automatic' ? `\n  activation="${p.activation}"` : ''}\n  items={[\n    { id: 'overview', label: 'Overview', content: <Overview /> },\n    { id: 'deployments', label: 'Deployments', count: 4, content: <Deployments /> },\n  ]}\n/>`,
    },
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    tier: 'primitive',
    status: 'stable',
    version: '1.4.0',
    lastUpdated: '2026-07-30',
    owner: 'Core Components',
    description: 'Shows where the current page sits in the hierarchy and lets users move up. Collapses middle items; becomes a single back link on mobile.',
    whenToUse: ['Hierarchies 3+ levels deep.'],
    whenNotToUse: ['Flat sites, or to show history (use the browser back).'],
    dos: ['Match each label to the destination page title.'],
    donts: ["Don't make the current page a link."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves through the links.' }], notes: ['nav aria-label="Breadcrumb" landmark with an ordered list.', 'Current page has aria-current="page".', 'Separators are decorative (aria-hidden).', 'The ellipsis is a real button with an accessible name.'] },
    tokens: ['breadcrumb.'],
    figma: { componentSet: 'Breadcrumb', properties: [{ name: 'Levels', type: 'VARIANT', values: ['2', '3', '4', 'Collapsed'], reactProp: 'items.length / maxItems' }, { name: 'Breakpoint', type: 'VARIANT', values: ['Desktop', 'Mobile'], reactProp: '— (CSS)' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 10 },
    playground: {
      controls: [{ name: 'maxItems', label: 'Max items', type: 'number', default: 4, min: 3, max: 6 }],
      render: (p) => <Breadcrumb maxItems={Number(p.maxItems)} items={[{ label: 'Home', href: '#' }, { label: 'Organisation', href: '#' }, { label: 'Projects', href: '#' }, { label: 'Atlas Billing', href: '#' }, { label: 'Environments', href: '#' }, { label: 'Production' }]} />,
      code: (p) => `<Breadcrumb\n  maxItems={${p.maxItems}}\n  items={[\n    { label: 'Home', href: '/' },\n    { label: 'Projects', href: '/projects' },\n    { label: 'Atlas Billing', href: '/projects/atlas' },\n    { label: 'Production' },\n  ]}\n/>`,
    },
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    tier: 'primitive',
    status: 'stable',
    version: '2.0.2',
    lastUpdated: '2026-08-08',
    owner: 'Data Experiences',
    description: 'Navigates between pages of a long collection, with optional range summary. Collapses to "Page X of Y" on mobile.',
    whenToUse: ['Tables and lists with more than ~50 items where position matters.'],
    whenNotToUse: ['Feeds where position does not matter: use "Load more".'],
    dos: ['Show the range summary for tables.', 'Keep pagination in the same place when changing pages.'],
    donts: ["Don't reset to page 1 when sorting without telling the user."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves through Previous, page numbers and Next.' }], notes: ['nav aria-label="Pagination"; current page has aria-current="page".', 'Each page button is named "Page N".', 'Range summary is a polite live region so changes are announced.'] },
    tokens: ['pagination.'],
    figma: { componentSet: 'Pagination', properties: [{ name: 'Breakpoint', type: 'VARIANT', values: ['Desktop', 'Mobile'], reactProp: '— (CSS)' }, { name: 'Summary', type: 'BOOLEAN', reactProp: 'totalItems + pageSize' }], nested: ['Pagination / Item (Kind: Number|Previous|Next, State: Default|Hover|Current|Disabled, Label: Text)'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 9 },
    playground: {
      controls: [
        { name: 'totalPages', label: 'Total pages', type: 'number', default: 16, min: 1, max: 50 },
        { name: 'siblingCount', label: 'Siblings', type: 'number', default: 1, min: 0, max: 3 },
        { name: 'summary', type: 'boolean', default: true },
      ],
      render: (p) => <Pagination key={String(p.totalPages)} totalPages={Number(p.totalPages)} siblingCount={Number(p.siblingCount)} defaultPage={5} totalItems={p.summary ? Number(p.totalPages) * 20 - 7 : undefined} pageSize={20} />,
      code: (p) => `<Pagination\n  totalPages={${p.totalPages}}\n  page={page}\n  onChange={setPage}${p.summary ? `\n  totalItems={${Number(p.totalPages) * 20 - 7}}\n  pageSize={20}` : ''}\n/>`,
    },
  },
  {
    id: 'sidebar-nav',
    name: 'Sidebar Navigation',
    category: 'Navigation',
    tier: 'composite',
    status: 'stable',
    version: '2.2.0',
    lastUpdated: '2026-10-25',
    owner: 'App Shell',
    description: 'Persistent vertical app navigation with sections, collapsible groups, badges and an icon-only rail mode.',
    whenToUse: ['Apps with 5+ top-level destinations.'],
    whenNotToUse: ['Marketing sites: use NavigationMenu.'],
    dos: ['Limit to one level of nesting.', 'On mobile, render inside a Drawer (as this portal does).'],
    donts: ["Don't use the collapsed rail without tooltips or titles for labels."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves through links and group toggles.' }, { keys: 'Enter / Space', action: 'Expands or collapses a group.' }], notes: ['nav landmark; groups use the disclosure pattern (aria-expanded/aria-controls), not role="menu".', 'Current page uses aria-current="page".', 'Collapsed labels stay in the DOM as visually hidden text.'] },
    tokens: ['sidebar.'],
    figma: { componentSet: 'Sidebar Navigation', properties: [{ name: 'Collapsed', type: 'VARIANT', values: ['False', 'True'], reactProp: 'collapsed' }], nested: ['Sidebar / Item (Collapsed, State: Default|Hover|Selected|Focus, Icon: Instance swap, Badge: Boolean, Expandable: Boolean)', 'Sidebar / Section title'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 7 },
    playground: { controls: [{ name: 'collapsed', type: 'boolean', default: false }], render: (p) => <SidebarDemo collapsed={p.collapsed as boolean} />, code: (p) => `<SidebarNav\n  activeId={route}${p.collapsed ? '\n  collapsed' : ''}\n  onNavigate={(item, e) => { e.preventDefault(); navigate(item.id); }}\n  sections={[\n    { id: 'main', items: [{ id: 'overview', label: 'Overview', icon: <LayoutDashboard /> }] },\n  ]}\n/>` },
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'Navigation',
    tier: 'composite',
    status: 'stable',
    version: '2.4.0',
    lastUpdated: '2026-11-20',
    owner: 'Core Components',
    description: 'A WAI-ARIA menu button: a list of actions revealed from a trigger. Supports icons, shortcuts, group labels, separators and destructive items.',
    whenToUse: ['Overflow actions on rows and cards ("…").', 'Grouping related secondary actions.'],
    whenNotToUse: ['Site navigation: use NavigationMenu (disclosure).', 'Choosing a form value: use Select.'],
    dos: ['Put destructive items last, after a separator.', 'Keep 3–10 items.'],
    donts: ["Don't nest submenus (not supported by design)."],
    accessibility: { keyboard: [{ keys: 'Enter / Space / ↓', action: 'Opens and focuses the first item.' }, { keys: '↑', action: 'Opens and focuses the last item.' }, { keys: '↑ / ↓ / Home / End', action: 'Moves between items (wraps).' }, { keys: 'A–Z', action: 'Typeahead to the next item starting with the typed text.' }, { keys: 'Esc', action: 'Closes and returns focus to the trigger.' }, { keys: 'Tab', action: 'Closes the menu and continues tabbing.' }], notes: ['Trigger gets aria-haspopup="menu", aria-expanded and aria-controls automatically.', 'Items are role="menuitem"; disabled items stay discoverable with aria-disabled.'] },
    tokens: ['menu.'],
    figma: { componentSet: 'Menu', properties: [], nested: ['Menu is a single component (the open panel); the trigger is any Button', 'Menu / Item (State: Default|Hover|Disabled, Destructive, Label, Icon: Boolean + glyph swap, Shortcut: Boolean + value)', 'Menu / Separator', 'Menu / Group label'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 12 },
    playground: {
      controls: [{ name: 'align', type: 'select', options: ['start', 'end'], default: 'start' }],
      render: (p) => <DropdownMenu align={p.align as never} trigger={<IconButton icon={<MoreHorizontal />} label="Row actions" variant="outline" />} items={sampleRowActions} />,
      code: (p) => `<DropdownMenu${p.align !== 'start' ? ` align="${p.align}"` : ''}\n  trigger={<IconButton icon={<MoreHorizontal />} label="Row actions" />}\n  items={[\n    { id: 'edit', label: 'Edit', icon: <Edit3 />, onSelect: edit },\n    { id: 'duplicate', label: 'Duplicate', shortcut: '⌘D', onSelect: duplicate },\n    { id: 'sep', type: 'separator' },\n    { id: 'delete', label: 'Delete', destructive: true, onSelect: confirmDelete },\n  ]}\n/>`,
    },
  },
  {
    id: 'navigation-menu',
    name: 'Navigation Menu',
    category: 'Navigation',
    tier: 'composite',
    status: 'stable',
    version: '1.6.0',
    lastUpdated: '2026-09-17',
    owner: 'App Shell',
    description: 'Top-level product navigation bar with brand, links, disclosure sub-menus and utilities. Collapses behind a toggle below the desktop breakpoint.',
    whenToUse: ['Global navigation with a small number of top-level sections.'],
    whenNotToUse: ['Deep app navigation: use SidebarNav.'],
    dos: ['Keep top-level items to 5–7.', 'Add descriptions to sub-links to aid scanning.'],
    donts: ["Don't open sub-menus on hover only."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves through links and sub-menu toggles.' }, { keys: 'Enter / Space', action: 'Opens a sub-menu (disclosure).' }, { keys: 'Esc', action: 'Closes open sub-menus.' }], notes: ['Disclosure pattern (button + aria-expanded), the WAI-recommended pattern for site navigation.', 'Mobile toggle has aria-expanded and an accessible name that reflects its state.'] },
    tokens: ['navbar.'],
    figma: { componentSet: 'Navigation Menu', properties: [{ name: 'Breakpoint', type: 'VARIANT', values: ['Desktop', 'Tablet', 'Mobile'], reactProp: '— (CSS)' }, { name: 'Mobile open', type: 'BOOLEAN', reactProp: 'internal state' }], nested: ['Nav / Link (Active: Boolean, Has children: Boolean)', 'Nav / Panel'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 6 },
    playground: {
      controls: [{ name: 'actions', type: 'boolean', default: true }],
      render: (p) => (
        <div style={{ border: 'var(--atlas-border-width-default) solid var(--atlas-color-border-default)', borderRadius: 'var(--atlas-radius-container)', minHeight: 'var(--atlas-width-tooltip)' }}>
          <NavigationMenu
            brand={<strong>Acme Cloud</strong>}
            activeId="products"
            onNavigate={(_, e) => e.preventDefault()}
            links={[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'products', label: 'Products', children: [{ id: 'compute', label: 'Compute', description: 'Virtual machines and containers' }, { id: 'storage', label: 'Storage', description: 'Object and block storage' }] },
              { id: 'billing', label: 'Billing' },
              { id: 'docs', label: 'Docs' },
            ]}
            actions={p.actions ? <IconButton icon={<Bell />} label="Notifications" /> : undefined}
          />
        </div>
      ),
      code: () => `<NavigationMenu\n  brand={<Logo />}\n  activeId="products"\n  links={[\n    { id: 'dashboard', label: 'Dashboard', href: '/' },\n    { id: 'products', label: 'Products', children: [...] },\n  ]}\n  actions={<IconButton icon={<Bell />} label="Notifications" />}\n/>`,
    },
  },
];

export const layoutDocs: ComponentDoc[] = [
  {
    id: 'container',
    name: 'Container',
    category: 'Layout',
    tier: 'primitive',
    status: 'stable',
    version: '1.2.0',
    lastUpdated: '2026-04-12',
    owner: 'App Shell',
    description: 'Centres content at a maximum width and applies the responsive page margin (16 / 24 / 32px).',
    whenToUse: ['As the outermost wrapper of page content.'],
    whenNotToUse: ['Inside cards or panels.'],
    dos: ['Use size="full" for data-dense dashboards.'],
    donts: ["Don't add your own horizontal page padding."],
    accessibility: { keyboard: [], notes: ['Use as="main" for the main landmark.'] },
    tokens: ['layout.page-margin'],
    figma: { componentSet: 'Layout / Container', properties: [{ name: 'Size', type: 'VARIANT', values: ['Small', 'Medium', 'Large', 'Full'], reactProp: 'size' }], nested: ['Uses Layout collection variables (Mobile/Tablet/Desktop modes) for padding'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 15 },
    playground: { controls: [{ name: 'size', type: 'select', options: ['small', 'medium', 'large', 'full'], default: 'small' }], render: (p) => <div style={{ background: 'var(--atlas-color-background-tertiary)', paddingBlock: 'var(--atlas-space-inset-md)' }}><Container size={p.size as never}>{demoBox(`Container: ${p.size}`)}</Container></div>, code: (p) => `<Container as="main" size="${p.size}">\n  …\n</Container>` },
  },
  {
    id: 'stack',
    name: 'Stack',
    category: 'Layout',
    tier: 'primitive',
    status: 'stable',
    version: '1.3.0',
    lastUpdated: '2026-06-02',
    owner: 'App Shell',
    description: 'One-dimensional layout with token-based gaps. Vertical stacks use space.stack.*, horizontal stacks use space.inline.*.',
    whenToUse: ['Spacing siblings consistently (form fields, button rows, card content).'],
    whenNotToUse: ['Two-dimensional layouts: use Grid.'],
    dos: ['Use collapseBelow="tablet" for toolbars that should stack on mobile.'],
    donts: ["Don't add margins to children of a Stack."],
    accessibility: { keyboard: [], notes: ['Purely visual; DOM order equals visual order so reading and focus order match (WCAG 1.3.2, 2.4.3).'] },
    tokens: ['space.stack', 'space.inline'],
    figma: { componentSet: 'Stack (reference)', properties: [{ name: 'Direction', type: 'VARIANT', values: ['Vertical', 'Horizontal'], reactProp: 'direction' }, { name: 'Gap', type: 'VARIANT', values: ['xs', 'sm', 'md', 'lg', 'xl'], reactProp: 'gap', note: 'Bound to space/stack/* variables on auto layout gap.' }], nested: ['Reference set: in product files use plain auto layout with the same gap variables'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 15 },
    playground: {
      controls: [
        { name: 'direction', type: 'select', options: ['vertical', 'horizontal'], default: 'horizontal' },
        { name: 'gap', type: 'select', options: ['none', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'], default: 'md' },
        { name: 'wrap', type: 'boolean', default: true },
      ],
      render: (p) => <Stack direction={p.direction as never} gap={p.gap as never} wrap={p.wrap as boolean}>{['One', 'Two', 'Three', 'Four'].map((l) => <div key={l}>{demoBox(l)}</div>)}</Stack>,
      code: (p) => `<Stack direction="${p.direction}" gap="${p.gap}"${p.wrap ? ' wrap' : ''}>\n  …\n</Stack>`,
    },
  },
  {
    id: 'grid',
    name: 'Grid',
    category: 'Layout',
    tier: 'primitive',
    status: 'stable',
    version: '1.3.0',
    lastUpdated: '2026-06-02',
    owner: 'App Shell',
    description: 'Responsive two-dimensional grid aligned to the 4 / 8 / 12-column system. Columns per breakpoint or auto-fit by minimum width.',
    whenToUse: ['Card grids, dashboards, multi-column forms.'],
    whenNotToUse: ['Simple rows of items: use Stack.'],
    dos: ['Prefer minItemWidth for card collections: it reflows naturally at any width.'],
    donts: ["Don't reorder items visually with CSS; keep DOM order meaningful."],
    accessibility: { keyboard: [], notes: ['Visual layout only; DOM order is preserved.'] },
    tokens: ['layout.gutter', 'layout.columns'],
    figma: { componentSet: 'Layout grids (styles)', properties: [], nested: ['Layout grid styles, not components: Grid/Mobile (4 columns, 16/16), Grid/Tablet (8, 24/20), Grid/Desktop (12, 32/24)', 'Apply the style to a frame; React: columns prop per breakpoint'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 14 },
    playground: {
      controls: [
        { name: 'mobile', type: 'number', default: 1, min: 1, max: 4 },
        { name: 'tablet', type: 'number', default: 2, min: 1, max: 8 },
        { name: 'desktop', type: 'number', default: 4, min: 1, max: 12 },
        { name: 'featured', label: 'Featured item spans 2', type: 'boolean', default: true },
      ],
      render: (p) => (
        <Grid columns={{ mobile: Number(p.mobile) as never, tablet: Number(p.tablet) as never, desktop: Number(p.desktop) as never }}>
          {Array.from({ length: 8 }, (_, i) => (
            <GridItem key={i} span={p.featured && i === 0 ? { mobile: 1, tablet: 2, desktop: 2 } : 1}>
              {demoBox(p.featured && i === 0 ? 'Featured' : `Item ${i + 1}`)}
            </GridItem>
          ))}
        </Grid>
      ),
      code: (p) => `<Grid columns={{ mobile: ${p.mobile}, tablet: ${p.tablet}, desktop: ${p.desktop} }}>\n  <GridItem span={{ tablet: 2 }}>Featured</GridItem>\n  {items.map((i) => <Card key={i.id}>…</Card>)}\n</Grid>`,
    },
  },
  {
    id: 'section',
    name: 'Section',
    category: 'Layout',
    tier: 'composite',
    status: 'stable',
    version: '1.1.0',
    lastUpdated: '2026-05-15',
    owner: 'App Shell',
    description: 'A titled region of a page with optional eyebrow, description and actions; a labelled landmark spaced by the responsive section-gap token.',
    whenToUse: ['Dividing a page into named regions (Members, Billing, Danger zone).'],
    whenNotToUse: ['Small groups inside a card: use a heading and Stack.'],
    dos: ['Keep heading levels sequential (Section h2 → Card h3).'],
    donts: ["Don't put a Section inside a Card."],
    accessibility: { keyboard: [], notes: ['<section aria-labelledby> becomes a region landmark named by its title.'] },
    tokens: ['layout.section-gap'],
    figma: { componentSet: 'Section header', properties: [{ name: 'Eyebrow', type: 'BOOLEAN', reactProp: 'eyebrow' }, { name: 'Eyebrow text', type: 'TEXT', reactProp: 'eyebrow' }, { name: 'Description', type: 'BOOLEAN', reactProp: 'description' }, { name: 'Description text', type: 'TEXT', reactProp: 'description' }, { name: 'Actions', type: 'BOOLEAN', reactProp: 'actions', note: 'Exposed Button instances.' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 11 },
    playground: {
      controls: [
        { name: 'title', type: 'text', default: 'Team members' },
        { name: 'description', type: 'text', default: 'People with access to this workspace.' },
        { name: 'actions', type: 'boolean', default: true },
      ],
      render: (p) => (
        <Section title={String(p.title)} description={String(p.description) || undefined} eyebrow="Workspace" actions={p.actions ? <><Button variant="outline" leadingIcon={<Filter />}>Filter</Button><Button leadingIcon={<Users />}>Invite</Button></> : undefined}>
          <Card padding="compact"><CardBody>Section content</CardBody></Card>
        </Section>
      ),
      code: (p) => `<Section\n  title="${p.title}"\n  description="${p.description}"${p.actions ? '\n  actions={<Button>Invite</Button>}' : ''}\n>\n  <Table … />\n</Section>`,
    },
  },
  {
    id: 'panel',
    name: 'Panel',
    category: 'Layout',
    tier: 'composite',
    status: 'stable',
    version: '1.4.0',
    lastUpdated: '2026-09-29',
    owner: 'App Shell',
    description: 'A bordered container with a header bar for grouping tools and data on dashboards and settings pages; optionally collapsible or flush.',
    whenToUse: ['Framing a workspace region (a chart, a table, a settings group).'],
    whenNotToUse: ['Representing one object in a collection: use Card.'],
    dos: ['Use flush for edge-to-edge tables and lists.'],
    donts: ["Don't nest panels more than one level."],
    accessibility: { keyboard: [{ keys: 'Enter / Space', action: 'Toggles a collapsible panel.' }], notes: ['Collapsible header uses a button with aria-expanded inside the heading (disclosure pattern).'] },
    tokens: ['panel.'],
    figma: { componentSet: 'Panel', properties: [{ name: 'Collapsed', type: 'VARIANT', values: ['False', 'True'], reactProp: 'defaultCollapsed' }, { name: 'Flush', type: 'VARIANT', values: ['False', 'True'], reactProp: 'flush' }, { name: 'Collapsible', type: 'BOOLEAN', reactProp: 'collapsible' }, { name: 'Actions', type: 'BOOLEAN', reactProp: 'actions' }, { name: 'Footer', type: 'BOOLEAN', reactProp: 'footer' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 8 },
    playground: {
      controls: [
        { name: 'collapsible', type: 'boolean', default: true },
        { name: 'flush', type: 'boolean', default: false },
        { name: 'footer', type: 'boolean', default: true },
      ],
      render: (p) => (
        <Panel title="Recent deployments" collapsible={p.collapsible as boolean} flush={p.flush as boolean} footer={p.footer ? 'Updated 2 minutes ago' : undefined} actions={<IconButton icon={<MoreHorizontal />} label="Panel actions" size="small" />}>
          {p.flush ? (
            <Table caption="Recent deployments" hideCaption columns={[{ key: 'svc', header: 'Service' }, { key: 'env', header: 'Environment' }, { key: 'when', header: 'When', align: 'end' }]} rows={[{ svc: 'payments-api', env: 'Production', when: '2h ago' }, { svc: 'ledger', env: 'Staging', when: '5h ago' }]} getRowId={(r) => r.svc} />
          ) : (
            <p>payments-api was deployed to Production 2 hours ago.</p>
          )}
        </Panel>
      ),
      code: (p) => `<Panel\n  title="Recent deployments"${p.collapsible ? '\n  collapsible' : ''}${p.flush ? '\n  flush' : ''}${p.footer ? '\n  footer="Updated 2 minutes ago"' : ''}\n>\n  …\n</Panel>`,
    },
  },
];

