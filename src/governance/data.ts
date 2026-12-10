/**
 * Governance records. ALL ENTRIES ARE DEMONSTRATION DATA illustrating how a
 * mature system is maintained; they are not real releases, teams or people.
 */
export interface ChangelogEntry {
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  summary: string;
  changes: Array<{ kind: 'Added' | 'Changed' | 'Fixed' | 'Deprecated' | 'Removed' | 'Breaking'; text: string }>;
}

export const changelog: ChangelogEntry[] = [
  {
    version: '1.4.0',
    date: '2026-12-01',
    type: 'minor',
    summary: 'Split Button (experimental), Notification (experimental), Table loading state.',
    changes: [
      { kind: 'Added', text: 'SplitButton (experimental) composed from Button, IconButton and DropdownMenu.' },
      { kind: 'Added', text: 'Notification and NotificationList (experimental).' },
      { kind: 'Added', text: 'Table `loading` and `emptyState` props.' },
      { kind: 'Fixed', text: 'Dark theme elevation: shadows now include a 1px light ring so floating surfaces separate from the canvas.' },
      { kind: 'Deprecated', text: 'Card `elevated` boolean prop. Use `variant="elevated"`. Runtime warning in development; removal in 2.0.0.' },
    ],
  },
  {
    version: '1.3.2',
    date: '2026-11-12',
    type: 'patch',
    summary: 'Accessibility fixes for TextInput and Tooltip.',
    changes: [
      { kind: 'Fixed', text: 'TextInput: error message is now referenced before helper text in aria-describedby.' },
      { kind: 'Fixed', text: 'Tooltip stays open while the pointer moves onto it (WCAG 1.4.13).' },
    ],
  },
  {
    version: '1.3.0',
    date: '2026-10-20',
    type: 'minor',
    summary: 'Responsive layout tokens and Layout variable collection.',
    changes: [
      { kind: 'Added', text: 'Responsive semantic tokens: layout.page-margin, layout.gutter, layout.section-gap, typography.display.*.' },
      { kind: 'Added', text: 'Figma Layout collection with Mobile / Tablet / Desktop modes.' },
      { kind: 'Changed', text: 'Grid gutter now follows layout.gutter (16 / 20 / 24px).' },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-06-01',
    type: 'major',
    summary: 'First stable release: three-layer tokens and 38 stable components.',
    changes: [
      { kind: 'Breaking', text: 'Token names moved from flat (--blue-600) to layered (--atlas-color-blue-600). Codemod: npx atlas-codemod tokens-v1.' },
      { kind: 'Breaking', text: 'Button `type` prop renamed to `variant`; `kind="danger"` is now `variant="destructive"`.' },
      { kind: 'Removed', text: 'Legacy Modal `isOpen` prop (deprecated since 0.8). Use `open`.' },
    ],
  },
];

export interface Proposal {
  id: string;
  title: string;
  requester: string;
  stage: 'Submitted' | 'Design review' | 'Accessibility review' | 'Engineering validation' | 'Approved' | 'Declined';
  submitted: string;
  summary: string;
}
export const proposals: Proposal[] = [
  { id: 'NP-031', title: 'Combobox (searchable select)', requester: 'Payments squad', stage: 'Design review', submitted: '2026-11-20', summary: 'Searchable single/multi select for long lists (countries, cost centres). Three teams have built local versions.' },
  { id: 'NP-029', title: 'Date Range Picker', requester: 'Analytics squad', stage: 'Accessibility review', submitted: '2026-11-02', summary: 'Calendar grid with keyboard navigation for report filters; extends Date Input.' },
  { id: 'NP-027', title: 'Stepper', requester: 'Onboarding squad', stage: 'Engineering validation', submitted: '2026-10-15', summary: 'Linear multi-step progress for setup flows.' },
  { id: 'NP-024', title: 'Coloured "Promo" button variant', requester: 'Growth squad', stage: 'Declined', submitted: '2026-09-28', summary: 'Declined: duplicates primary emphasis and adds a second accent colour. Recommended Button primary + Badge instead.' },
  { id: 'NP-033', title: 'Tag / Chip (interactive)', requester: 'Search squad', stage: 'Submitted', submitted: '2026-12-06', summary: 'Removable filter chips for search refinements.' },
];

export const owners = [
  { area: 'Tokens & theming', team: 'Design System Core', responsibilities: 'Token architecture, palette, theme parity, Figma variables sync' },
  { area: 'Core Components', team: 'Design System Core', responsibilities: 'Actions, data display, feedback primitives, overlay infrastructure' },
  { area: 'Forms', team: 'Forms Working Group (federated)', responsibilities: 'Form controls, validation patterns, FormField contract' },
  { area: 'Data Experiences', team: 'Data Platform squad (federated)', responsibilities: 'Table, Pagination, Data List, data-viz guidance' },
  { area: 'App Shell', team: 'Platform UI squad (federated)', responsibilities: 'Navigation, layout primitives, responsive behaviour' },
  { area: 'Content Design', team: 'UX Writing guild', responsibilities: 'Voice and tone, labels, error and empty-state copy' },
  { area: 'Accessibility', team: 'Accessibility champions network', responsibilities: 'Reviews, assistive-technology testing, audit sign-off' },
];
