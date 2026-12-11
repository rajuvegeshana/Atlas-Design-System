import { Copy, Download, Edit3, FileText, Share2, Trash2, AlignCenter, AlignLeft, AlignRight, Settings } from 'lucide-react';
import { Button, IconButton, ButtonGroup, Link, SplitButton } from '@/components';
import { defaultsOf, jsxProps, type ComponentDoc, type Control } from './types';
import { iconFrom, iconOptions } from './icons';

const buttonControls: Control[] = [
  { name: 'children', label: 'Label', type: 'text', default: 'Save changes' },
  { name: 'variant', type: 'select', options: ['primary', 'secondary', 'tertiary', 'outline', 'ghost', 'destructive'], default: 'primary' },
  { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'medium' },
  { name: 'leadingIcon', label: 'Leading icon', type: 'select', options: iconOptions, default: 'none' },
  { name: 'trailingIcon', label: 'Trailing icon', type: 'select', options: iconOptions, default: 'none' },
  { name: 'fullWidth', label: 'Full width', type: 'boolean', default: false },
  { name: 'loading', type: 'boolean', default: false },
  { name: 'disabled', type: 'boolean', default: false },
];
const bd = defaultsOf(buttonControls);

export const actionDocs: ComponentDoc[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'Actions',
    tier: 'primitive',
    status: 'stable',
    version: '3.2.0',
    lastUpdated: '2026-11-28',
    owner: 'Core Components',
    description: 'Triggers an action or event: submitting a form, opening a dialog, starting a process. One component covers six emphasis levels, three sizes and every interaction state.',
    whenToUse: ['To perform an action on the current page (save, submit, create, delete).', 'To open an overlay such as a Dialog or Drawer.', 'As the primary call to action in a form or empty state.'],
    whenNotToUse: ['To navigate to another page: use Link.', 'For on/off settings: use Switch.', 'For choosing one of several views: use Tabs or a segmented ButtonGroup.'],
    dos: ['Use one primary button per view region to make the main path obvious.', 'Write labels as verb + noun ("Create project"), in sentence case.', 'Use loading instead of disabling while an async action runs, so focus is kept.', 'Pair destructive buttons with a ConfirmationDialog for irreversible actions.'],
    donts: ["Don't use more than one primary button side by side.", "Don't disable a submit button to signal invalid input; let users submit and show errors.", "Don't use vague labels like \"OK\", \"Yes\" or \"Click here\".", "Don't override colours with custom CSS; choose a variant."],
    accessibility: {
      keyboard: [
        { keys: 'Tab', action: 'Moves focus to the button.' },
        { keys: 'Enter / Space', action: 'Activates the button.' },
      ],
      notes: [
        'Renders a native <button type="button"> so it is focusable and announced as a button without ARIA.',
        'Loading sets aria-busy="true" and aria-disabled="true" but keeps the button focusable; a visually hidden "Loading" status is announced.',
        'Icons are aria-hidden; the label is always the accessible name.',
        'All variants meet 4.5:1 text contrast and 3:1 focus-indicator contrast in light and dark themes (verified by tests/contrast.test.ts).',
        'Medium (40px) and small (32px) both exceed the WCAG 2.2 AA 24×24px target size minimum.',
      ],
    },
    tokens: ['button.'],
    figma: {
      componentSet: 'Button',
      properties: [
        { name: 'Variant', type: 'VARIANT', values: ['Primary', 'Secondary', 'Tertiary', 'Outline', 'Ghost', 'Destructive'], reactProp: 'variant' },
        { name: 'Size', type: 'VARIANT', values: ['Small', 'Medium', 'Large'], reactProp: 'size' },
        { name: 'State', type: 'VARIANT', values: ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'], reactProp: '— (CSS state) / disabled', note: 'Hover, Pressed and Focus are :hover, :active and :focus-visible in code, so they are design-only variants. Disabled maps to the prop.' },
        { name: 'Label', type: 'TEXT', reactProp: 'children' },
        { name: 'Leading icon', type: 'BOOLEAN', reactProp: 'leadingIcon (presence)' },
        { name: 'Leading icon glyph', type: 'INSTANCE_SWAP', reactProp: 'leadingIcon={<Icon />}' },
        { name: 'Trailing icon', type: 'BOOLEAN', reactProp: 'trailingIcon (presence)' },
        { name: 'Trailing icon glyph', type: 'INSTANCE_SWAP', reactProp: 'trailingIcon={<Icon />}' },
        { name: 'Loading', type: 'BOOLEAN', reactProp: 'loading', note: 'Shows the spinner layer; hide the leading icon when on.' },
      ],
      nested: ['Icon / *', 'Spinner'],
    },
    meta: { docs: 'complete', a11y: 'passed', adoption: 14 },
    playground: {
      controls: buttonControls,
      render: (p) => (
        <Button
          variant={p.variant as never}
          size={p.size as never}
          leadingIcon={iconFrom(p.leadingIcon)}
          trailingIcon={iconFrom(p.trailingIcon)}
          fullWidth={p.fullWidth as boolean}
          loading={p.loading as boolean}
          disabled={p.disabled as boolean}
        >
          {String(p.children)}
        </Button>
      ),
      code: (p) => {
        const attrs = jsxProps(p, bd, ['children', 'leadingIcon', 'trailingIcon']);
        const lead = p.leadingIcon !== 'none' ? ` leadingIcon={<${p.leadingIcon} />}` : '';
        const trail = p.trailingIcon !== 'none' ? ` trailingIcon={<${p.trailingIcon} />}` : '';
        return `<Button${attrs ? ' ' + attrs : ''}${lead}${trail}>\n  ${p.children}\n</Button>`;
      },
    },
  },
  {
    id: 'icon-button',
    name: 'Icon Button',
    category: 'Actions',
    tier: 'primitive',
    status: 'stable',
    version: '3.2.0',
    lastUpdated: '2026-11-28',
    owner: 'Core Components',
    description: 'A square, icon-only button for compact, frequently used actions in toolbars, table rows and headers. Shares Button tokens and variants.',
    whenToUse: ['In dense UI where the icon is universally understood (close, edit, more).', 'As a toggle in a toolbar (with pressed).'],
    whenNotToUse: ['When the icon meaning is ambiguous: use Button with a label.', 'As the primary action of a page.'],
    dos: ['Always pass a descriptive label ("Delete invoice INV-204"); TypeScript requires it.', 'Wrap in a Tooltip so sighted mouse users see the label too.', 'Default to the ghost variant to keep toolbars quiet.'],
    donts: ["Don't invent new icons for common actions; use the Lucide set.", "Don't put two icon buttons with the same icon and different meanings in one view."],
    accessibility: {
      keyboard: [{ keys: 'Enter / Space', action: 'Activates; toggles pressed state when `pressed` is set.' }],
      notes: ['`label` is required and becomes aria-label.', '`pressed` exposes aria-pressed for toggle buttons.', 'Square target is 32/40/48px.'],
    },
    tokens: ['button.'],
    figma: {
      componentSet: 'Icon Button',
      properties: [
        { name: 'Variant', type: 'VARIANT', values: ['Primary', 'Secondary', 'Tertiary', 'Outline', 'Ghost', 'Destructive'], reactProp: 'variant' },
        { name: 'Size', type: 'VARIANT', values: ['Small', 'Medium', 'Large'], reactProp: 'size' },
        { name: 'State', type: 'VARIANT', values: ['Default', 'Hover', 'Focus', 'Disabled'], reactProp: '— / disabled' },
        { name: 'Icon', type: 'INSTANCE_SWAP', reactProp: 'icon' },
        { name: 'Label (a11y)', type: 'TEXT', reactProp: 'label', note: 'Stored in the layer description for handoff; not visible.' },
      ],
    },
    composedOf: ['Button (styles)'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 12 },
    playground: {
      controls: [
        { name: 'icon', type: 'select', options: iconOptions.slice(1), default: 'Settings' },
        { name: 'label', type: 'text', default: 'Open settings' },
        { name: 'variant', type: 'select', options: ['ghost', 'outline', 'tertiary', 'secondary', 'primary', 'destructive'], default: 'ghost' },
        { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'medium' },
        { name: 'pressed', type: 'boolean', default: false },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => <IconButton icon={iconFrom(p.icon) ?? <Settings />} label={String(p.label)} variant={p.variant as never} size={p.size as never} pressed={p.pressed ? true : undefined} disabled={p.disabled as boolean} />,
      code: (p) => `<IconButton icon={<${p.icon} />} label="${p.label}"${p.variant !== 'ghost' ? ` variant="${p.variant}"` : ''}${p.size !== 'medium' ? ` size="${p.size}"` : ''}${p.pressed ? ' pressed' : ''}${p.disabled ? ' disabled' : ''} />`,
    },
  },
  {
    id: 'button-group',
    name: 'Button Group',
    category: 'Actions',
    tier: 'composite',
    status: 'stable',
    version: '2.1.0',
    lastUpdated: '2026-09-14',
    owner: 'Core Components',
    description: 'Groups related buttons. `spaced` lays out a set of actions (dialog footers); `attached` fuses them into a segmented control or toolbar.',
    whenToUse: ['For a dialog or form footer with primary and secondary actions.', 'For toolbars of related formatting or view actions.'],
    whenNotToUse: ['For switching between content panels: use Tabs.', 'For more than ~5 actions: move extras into a DropdownMenu.'],
    dos: ['Set size and variant once on the group; children inherit.', 'Order actions consistently: secondary then primary on the right.'],
    donts: ["Don't mix sizes inside a group.", "Don't attach buttons with different variants."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves through each button in order.' }], notes: ['role="group" with a required aria-label names the set.', 'Focused attached buttons are raised (z-index) so the focus ring is never clipped.'] },
    tokens: ['button.'],
    figma: { componentSet: 'Button Group', properties: [{ name: 'Appearance', type: 'VARIANT', values: ['Spaced', 'Attached'], reactProp: 'appearance' }, { name: 'Orientation', type: 'VARIANT', values: ['Horizontal', 'Vertical'], reactProp: 'orientation' }, { name: 'Count', type: 'VARIANT', values: ['2', '3', '4'], reactProp: 'children', note: 'Use auto layout; slot instances are Buttons.' }], nested: ['Button', 'Icon Button'] },
    composedOf: ['Button', 'Icon Button'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 9 },
    playground: {
      controls: [
        { name: 'appearance', type: 'select', options: ['spaced', 'attached'], default: 'attached' },
        { name: 'orientation', type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' },
        { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'medium' },
        { name: 'variant', type: 'select', options: ['outline', 'tertiary', 'ghost'], default: 'outline' },
      ],
      render: (p) => (
        <ButtonGroup aria-label="Text alignment" appearance={p.appearance as never} orientation={p.orientation as never} size={p.size as never} variant={p.variant as never}>
          <Button leadingIcon={<AlignLeft />}>Left</Button>
          <Button leadingIcon={<AlignCenter />}>Center</Button>
          <Button leadingIcon={<AlignRight />}>Right</Button>
        </ButtonGroup>
      ),
      code: (p) => `<ButtonGroup aria-label="Text alignment" appearance="${p.appearance}"${p.orientation !== 'horizontal' ? ` orientation="${p.orientation}"` : ''} variant="${p.variant}"${p.size !== 'medium' ? ` size="${p.size}"` : ''}>\n  <Button leadingIcon={<AlignLeft />}>Left</Button>\n  <Button leadingIcon={<AlignCenter />}>Center</Button>\n  <Button leadingIcon={<AlignRight />}>Right</Button>\n</ButtonGroup>`,
    },
  },
  {
    id: 'link',
    name: 'Link',
    category: 'Actions',
    tier: 'primitive',
    status: 'stable',
    version: '2.0.3',
    lastUpdated: '2026-08-02',
    owner: 'Core Components',
    description: 'Navigates to another page, section or external resource. Inline links live in prose; standalone links are navigational entry points.',
    whenToUse: ['To navigate to another URL or route.', 'For references inside body text.'],
    whenNotToUse: ['To perform an action (submit, delete, open dialog): use Button.'],
    dos: ['Make link text meaningful out of context ("View billing history").', 'Use `external` for other domains so users are warned about the new tab.'],
    donts: ["Don't use \"click here\" or bare URLs as link text.", "Don't remove the underline from inline links; colour alone is not enough (WCAG 1.4.1)."],
    accessibility: { keyboard: [{ keys: 'Enter', action: 'Follows the link.' }], notes: ['Native <a href> keeps browser behaviours (open in new tab, copy link).', 'External links append a visually hidden "(opens in a new tab)".', 'Inline links are always underlined so they do not rely on colour.'] },
    tokens: ['color.text.link'],
    figma: { componentSet: 'Link', properties: [{ name: 'Variant', type: 'VARIANT', values: ['Inline', 'Standalone'], reactProp: 'variant' }, { name: 'State', type: 'VARIANT', values: ['Default', 'Hover', 'Focus'], reactProp: '—' }, { name: 'External', type: 'BOOLEAN', reactProp: 'external' }, { name: 'Text', type: 'TEXT', reactProp: 'children' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 15 },
    playground: {
      controls: [
        { name: 'children', label: 'Text', type: 'text', default: 'View billing history' },
        { name: 'variant', type: 'select', options: ['inline', 'standalone'], default: 'inline' },
        { name: 'external', type: 'boolean', default: false },
      ],
      render: (p) => (
        <p>
          {p.variant === 'inline' ? 'Your invoices are ready. ' : null}
          <Link href="#link" variant={p.variant as never} external={p.external as boolean} onClick={(e) => e.preventDefault()}>
            {String(p.children)}
          </Link>
        </p>
      ),
      code: (p) => `<Link href="/billing"${p.variant !== 'inline' ? ` variant="${p.variant}"` : ''}${p.external ? ' external' : ''}>\n  ${p.children}\n</Link>`,
    },
  },
  {
    id: 'split-button',
    name: 'Split Button',
    category: 'Actions',
    tier: 'composite',
    status: 'experimental',
    version: '0.9.0',
    lastUpdated: '2026-11-30',
    owner: 'Core Components',
    description: 'A default action with a menu of related alternatives (e.g. "Export as PDF" + CSV, XLSX). Composed from Button, IconButton and DropdownMenu.',
    whenToUse: ['When one action is used most of the time and close variations exist.'],
    whenNotToUse: ['When the options are unrelated: use a DropdownMenu with a neutral trigger.', 'When the default is unclear: present the options equally.'],
    dos: ['Make the main label describe exactly what the main button does.', 'Keep 2–6 menu options.'],
    donts: ["Don't put destructive actions as the default action.", "Don't nest a split button inside another menu."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Main action and menu toggle are separate tab stops.' }, { keys: 'Enter / Space / ↓', action: 'On the toggle, opens the menu and focuses the first item.' }, { keys: '↑ / ↓ / Home / End', action: 'Moves within the menu.' }, { keys: 'Esc', action: 'Closes the menu and returns focus to the toggle.' }], notes: ['The toggle has its own accessible name ("More export options").', 'Experimental: pending usability review of mobile behaviour (see Governance > Proposals).'] },
    tokens: ['button.', 'menu.'],
    figma: { componentSet: 'Split Button', properties: [{ name: 'Variant', type: 'VARIANT', values: ['Primary', 'Secondary', 'Tertiary', 'Outline'], reactProp: 'variant' }, { name: 'Size', type: 'VARIANT', values: ['Small', 'Medium', 'Large'], reactProp: 'size' }, { name: 'Open', type: 'BOOLEAN', reactProp: '— (internal state)', note: 'Shows a Menu instance below the button.' }], nested: ['Action (exposed Button instance: set its Label)', 'Icon Button (menu trigger)', 'Menu'] },
    composedOf: ['Button', 'Icon Button', 'Dropdown Menu'],
    meta: { docs: 'partial', a11y: 'in-review', adoption: 2 },
    playground: {
      controls: [
        { name: 'children', label: 'Label', type: 'text', default: 'Export as PDF' },
        { name: 'variant', type: 'select', options: ['primary', 'secondary', 'outline', 'tertiary'], default: 'primary' },
        { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'medium' },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => (
        <SplitButton
          onClick={() => undefined}
          variant={p.variant as never}
          size={p.size as never}
          disabled={p.disabled as boolean}
          leadingIcon={<Download />}
          menuLabel="More export options"
          items={[
            { id: 'csv', label: 'Export as CSV', icon: <FileText /> },
            { id: 'xlsx', label: 'Export as Excel', icon: <FileText /> },
            { id: 'sep', type: 'separator' },
            { id: 'share', label: 'Share link', icon: <Share2 /> },
          ]}
        >
          {String(p.children)}
        </SplitButton>
      ),
      code: (p) => `<SplitButton\n  onClick={exportPdf}${p.variant !== 'primary' ? `\n  variant="${p.variant}"` : ''}\n  menuLabel="More export options"\n  items={[\n    { id: 'csv', label: 'Export as CSV', onSelect: exportCsv },\n    { id: 'xlsx', label: 'Export as Excel', onSelect: exportXlsx },\n  ]}\n>\n  ${p.children}\n</SplitButton>`,
    },
  },
];

// Re-exported so the stories can share realistic menu content.
export const sampleRowActions = [
  { id: 'edit', label: 'Edit', icon: <Edit3 />, shortcut: 'E' },
  { id: 'duplicate', label: 'Duplicate', icon: <Copy />, shortcut: '⌘D' },
  { id: 'sep', type: 'separator' as const },
  { id: 'delete', label: 'Delete', icon: <Trash2 />, destructive: true },
];
