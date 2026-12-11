import { Mail } from 'lucide-react';
import { TextInput, Textarea, Select, Checkbox, RadioGroup, Radio, Switch, SearchInput, DateInput, FormField } from '@/components';
import type { ComponentDoc, Control } from './types';

const fieldControls = (label: string, placeholder = ''): Control[] => [
  { name: 'label', type: 'text', default: label },
  { name: 'placeholder', type: 'text', default: placeholder },
  { name: 'helperText', label: 'Helper text', type: 'text', default: '' },
  { name: 'error', label: 'Error message', type: 'text', default: '' },
  { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'medium' },
  { name: 'required', type: 'boolean', default: false },
  { name: 'disabled', type: 'boolean', default: false },
];
const fieldAttrs = (p: Record<string, unknown>) =>
  [
    `label="${p.label}"`,
    p.placeholder ? `placeholder="${p.placeholder}"` : '',
    p.helperText ? `helperText="${p.helperText}"` : '',
    p.error ? `error="${p.error}"` : '',
    p.size && p.size !== 'medium' ? `size="${p.size}"` : '',
    p.required ? 'required' : '',
    p.disabled ? 'disabled' : '',
  ].filter(Boolean);
const fieldA11y = {
  keyboard: [{ keys: 'Tab', action: 'Moves focus into the field.' }],
  notes: [
    'The label is a real <label for>; clicking it focuses the control.',
    'Helper and error text are linked with aria-describedby (error first, so it is read before the hint).',
    'An error sets aria-invalid="true" and is shown with an icon and text, never colour alone.',
    'Required fields set the native required attribute; the visual asterisk is aria-hidden to avoid "star" being read.',
    'Field border (border.strong) meets 3:1 non-text contrast against background.primary.',
  ],
};
const fieldFigma = (set: string) => ({
  componentSet: set,
  properties: [
    { name: 'Size', type: 'VARIANT' as const, values: ['Small', 'Medium', 'Large'], reactProp: 'size' },
    { name: 'State', type: 'VARIANT' as const, values: ['Default', 'Hover', 'Focus', 'Error', 'Disabled'], reactProp: '— / error / disabled', note: 'Error maps to the presence of the `error` prop.' },
    { name: 'Label', type: 'TEXT' as const, reactProp: 'label' },
    { name: 'Show label', type: 'BOOLEAN' as const, reactProp: 'label (presence)' },
    { name: 'Required', type: 'BOOLEAN' as const, reactProp: 'required' },
    { name: 'Value / placeholder', type: 'TEXT' as const, reactProp: 'value / placeholder' },
    { name: 'Leading icon', type: 'BOOLEAN' as const, reactProp: 'leadingIcon (presence)' },
    { name: 'Leading icon glyph', type: 'INSTANCE_SWAP' as const, reactProp: 'leadingIcon={<Icon />}' },
    { name: 'Helper text', type: 'TEXT' as const, reactProp: 'helperText' },
    { name: 'Show helper', type: 'BOOLEAN' as const, reactProp: 'helperText (presence)' },
  ],
  nested: ['Form Field / Label', 'Form Field / Message'],
});

export const formDocs: ComponentDoc[] = [
  {
    id: 'form-field',
    name: 'Form Field',
    category: 'Forms',
    tier: 'primitive',
    status: 'stable',
    version: '2.4.0',
    lastUpdated: '2026-10-20',
    owner: 'Forms Working Group',
    description: 'The wrapper that gives every control a label, helper text, error message and correct ARIA wiring. Controls read ids from context, so teams never hand-wire htmlFor or aria-describedby.',
    whenToUse: ['To wrap a custom or third-party control so it matches Atlas field anatomy.', 'Implicitly, via the `label` prop on TextInput, Textarea, Select, SearchInput and DateInput.'],
    whenNotToUse: ['For Checkbox, Radio and Switch: they have their own inline label layout.'],
    dos: ['Keep labels short and always visible. Placeholder is not a label.', 'Write errors that explain how to fix the problem ("Enter an email like name@company.com").'],
    donts: ["Don't hide labels except in toolbars where context is obvious (use hideLabel, never remove).", "Don't show an error before the user has interacted with the field."],
    accessibility: fieldA11y,
    tokens: ['field.'],
    figma: { componentSet: 'Form Field', properties: [{ name: 'State', type: 'VARIANT', values: ['Default', 'Error'], reactProp: 'error (presence)' }, { name: 'Label', type: 'TEXT', reactProp: 'label' }, { name: 'Helper', type: 'BOOLEAN', reactProp: 'helperText (presence)' }, { name: 'Helper text', type: 'TEXT', reactProp: 'helperText / error' }, { name: 'Required', type: 'BOOLEAN', reactProp: 'required' }, { name: 'Control', type: 'INSTANCE_SWAP', reactProp: 'children', note: 'Swap "Form Field / Slot" for any Atlas input control.' }], nested: ['Form Field / Slot'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 13 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Cost centre' },
        { name: 'helperText', label: 'Helper text', type: 'text', default: 'Used for internal billing reports.' },
        { name: 'error', label: 'Error message', type: 'text', default: '' },
        { name: 'required', type: 'boolean', default: true },
        { name: 'showOptional', label: 'Show "(optional)"', type: 'boolean', default: false },
      ],
      render: (p) => (
        <FormField label={String(p.label)} helperText={String(p.helperText) || undefined} error={String(p.error) || undefined} required={p.required as boolean} showOptional={p.showOptional as boolean}>
          <TextInput placeholder="e.g. CC-1042" />
        </FormField>
      ),
      code: (p) => `<FormField label="${p.label}"${p.helperText ? ` helperText="${p.helperText}"` : ''}${p.error ? ` error="${p.error}"` : ''}${p.required ? ' required' : ''}>\n  <TextInput placeholder="e.g. CC-1042" />\n</FormField>`,
    },
  },
  {
    id: 'text-input',
    name: 'Text Input',
    category: 'Forms',
    tier: 'primitive',
    status: 'stable',
    version: '3.0.1',
    lastUpdated: '2026-11-12',
    owner: 'Forms Working Group',
    description: 'Single-line text entry with optional icons and unit suffix. Pass `label` for a complete accessible field.',
    whenToUse: ['Short free-text values: names, emails, IDs, numbers with units.'],
    whenNotToUse: ['Multi-line text: use Textarea.', 'Picking from known options: use Select, Radio or Checkbox.'],
    dos: ['Use the right `type` and `autoComplete` (email, tel, name) for autofill and mobile keyboards.', 'Size the field to the expected input length when in multi-column forms.'],
    donts: ["Don't use placeholder text as the only label.", "Don't disable paste on password or email fields."],
    accessibility: fieldA11y,
    tokens: ['input.', 'field.'],
    figma: fieldFigma('Text Input'),
    composedOf: ['Form Field'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 15 },
    playground: {
      controls: [...fieldControls('Work email', 'name@company.com'), { name: 'leadingIcon', label: 'Leading icon', type: 'boolean', default: true }],
      render: (p) => (
        <TextInput
          type="email"
          label={String(p.label)}
          placeholder={String(p.placeholder)}
          helperText={String(p.helperText) || undefined}
          error={String(p.error) || undefined}
          size={p.size as never}
          required={p.required as boolean}
          disabled={p.disabled as boolean}
          leadingIcon={p.leadingIcon ? <Mail /> : undefined}
          autoComplete="email"
        />
      ),
      code: (p) => `<TextInput\n  type="email"\n  ${fieldAttrs(p).join('\n  ')}${p.leadingIcon ? '\n  leadingIcon={<Mail />}' : ''}\n/>`,
    },
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    tier: 'primitive',
    status: 'stable',
    version: '2.2.0',
    lastUpdated: '2026-07-19',
    owner: 'Forms Working Group',
    description: 'Multi-line text entry with an optional live character counter.',
    whenToUse: ['Descriptions, comments, notes and other text longer than one line.'],
    whenNotToUse: ['Rich text formatting: use the Editor pattern (roadmap).'],
    dos: ['Set rows to fit the typical answer.', 'Use showCount with maxLength when there is a hard limit.'],
    donts: ["Don't set resize to none unless the layout truly cannot grow."],
    accessibility: { keyboard: fieldA11y.keyboard, notes: [...fieldA11y.notes, 'The counter is linked with aria-describedby and updates politely via aria-live.'] },
    tokens: ['input.', 'field.'],
    figma: fieldFigma('Textarea'),
    composedOf: ['Form Field'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 10 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Change summary' },
        { name: 'helperText', label: 'Helper text', type: 'text', default: 'Shown in the release notes.' },
        { name: 'error', label: 'Error message', type: 'text', default: '' },
        { name: 'showCount', label: 'Show count', type: 'boolean', default: true },
        { name: 'maxLength', label: 'Max length', type: 'number', default: 200, min: 10, max: 1000 },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => <Textarea label={String(p.label)} helperText={String(p.helperText) || undefined} error={String(p.error) || undefined} showCount={p.showCount as boolean} maxLength={Number(p.maxLength)} disabled={p.disabled as boolean} />,
      code: (p) => `<Textarea\n  label="${p.label}"${p.helperText ? `\n  helperText="${p.helperText}"` : ''}${p.showCount ? `\n  showCount\n  maxLength={${p.maxLength}}` : ''}\n/>`,
    },
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Forms',
    tier: 'primitive',
    status: 'stable',
    version: '2.3.0',
    lastUpdated: '2026-10-02',
    owner: 'Forms Working Group',
    description: 'Choose one option from a list. Built on the native <select> for platform-correct keyboard, screen reader and mobile picker behaviour.',
    whenToUse: ['5–15 mutually exclusive options.', 'When space is limited and the default is sensible.'],
    whenNotToUse: ['2–5 options that benefit from being visible: use RadioGroup.', 'Long or searchable lists: use Combobox (proposed).'],
    dos: ['Order options logically (alphabetical, frequency, or natural order).', 'Use a placeholder like "Select a region" only when there is no sensible default.'],
    donts: ["Don't use Select for navigation.", "Don't auto-submit on change; users browse with arrow keys."],
    accessibility: { keyboard: [{ keys: '↑ / ↓', action: 'Changes the selection (native).' }, { keys: 'Alt + ↓ / Space', action: 'Opens the native list.' }, { keys: 'Type a letter', action: 'Jumps to the matching option.' }], notes: fieldA11y.notes },
    tokens: ['input.', 'field.'],
    figma: fieldFigma('Select'),
    composedOf: ['Form Field'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 14 },
    playground: {
      controls: fieldControls('Data region', 'Select a region').filter((c) => c.name !== 'helperText' || true),
      render: (p) => (
        <Select
          label={String(p.label)}
          placeholder={String(p.placeholder) || undefined}
          helperText={String(p.helperText) || undefined}
          error={String(p.error) || undefined}
          size={p.size as never}
          required={p.required as boolean}
          disabled={p.disabled as boolean}
          options={[
            { value: 'eu', label: 'Europe (Frankfurt)' },
            { value: 'us', label: 'United States (Virginia)' },
            { value: 'ap', label: 'Asia Pacific (Singapore)' },
            { value: 'in', label: 'India (Mumbai)' },
          ]}
        />
      ),
      code: (p) => `<Select\n  ${fieldAttrs(p).join('\n  ')}\n  options={[\n    { value: 'eu', label: 'Europe (Frankfurt)' },\n    { value: 'us', label: 'United States (Virginia)' },\n  ]}\n/>`,
    },
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    tier: 'primitive',
    status: 'stable',
    version: '2.1.2',
    lastUpdated: '2026-09-01',
    owner: 'Forms Working Group',
    description: 'Selects one or more independent options, or confirms a single statement. Supports an indeterminate state for "select all".',
    whenToUse: ['Multiple independent options.', 'A single opt-in ("I agree to the terms").', 'Row selection in tables.'],
    whenNotToUse: ['Mutually exclusive options: use RadioGroup.', 'Settings that apply immediately: use Switch.'],
    dos: ['Write labels as positive statements.', 'Use indeterminate only for parent checkboxes of a partially selected group.'],
    donts: ["Don't use a checkbox to trigger an immediate action."],
    accessibility: { keyboard: [{ keys: 'Space', action: 'Toggles the checkbox.' }], notes: ['Native <input type="checkbox"> visually replaced; the input still receives focus and clicks.', 'Indeterminate is set via the DOM property and announced as "mixed".', 'Hit area extends 4px beyond the 18px box.'] },
    tokens: ['checkbox.'],
    figma: { componentSet: 'Checkbox', properties: [{ name: 'Value', type: 'VARIANT', values: ['Unchecked', 'Checked', 'Indeterminate'], reactProp: 'checked / indeterminate' }, { name: 'State', type: 'VARIANT', values: ['Default', 'Hover', 'Focus', 'Disabled'], reactProp: '— / disabled' }, { name: 'Label', type: 'TEXT', reactProp: 'label' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 13 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Email me about product updates' },
        { name: 'description', type: 'text', default: 'At most twice a month.' },
        { name: 'defaultChecked', label: 'Checked', type: 'boolean', default: true },
        { name: 'indeterminate', type: 'boolean', default: false },
        { name: 'error', type: 'text', default: '' },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => <Checkbox key={String(p.defaultChecked)} label={String(p.label)} description={String(p.description) || undefined} defaultChecked={p.defaultChecked as boolean} indeterminate={p.indeterminate as boolean} error={String(p.error) || undefined} disabled={p.disabled as boolean} />,
      code: (p) => `<Checkbox\n  label="${p.label}"${p.description ? `\n  description="${p.description}"` : ''}${p.defaultChecked ? '\n  defaultChecked' : ''}${p.indeterminate ? '\n  indeterminate' : ''}${p.disabled ? '\n  disabled' : ''}\n/>`,
    },
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'Forms',
    tier: 'composite',
    status: 'stable',
    version: '2.1.0',
    lastUpdated: '2026-09-01',
    owner: 'Forms Working Group',
    description: 'RadioGroup + Radio: exactly one choice from a small, visible set. The group renders a fieldset and legend.',
    whenToUse: ['2–6 mutually exclusive options that users should compare.'],
    whenNotToUse: ['More than ~6 options: use Select.', 'Independent options: use Checkbox.'],
    dos: ['Pre-select the safest or most common option where appropriate.', 'Use descriptions to clarify trade-offs between options.'],
    donts: ["Don't use a single radio button.", "Don't leave a group without a legend."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Moves into the group (to the selected radio).' }, { keys: '↑ ↓ ← →', action: 'Moves and selects the next/previous radio (native).' }], notes: ['fieldset/legend announce the group label on entry.', 'Group-level error is linked via aria-describedby on the fieldset.'] },
    tokens: ['radio.', 'checkbox.'],
    figma: { componentSet: 'Radio', properties: [{ name: 'Selected', type: 'VARIANT', values: ['Off', 'On'], reactProp: 'RadioGroup.value === value' }, { name: 'State', type: 'VARIANT', values: ['Default', 'Hover', 'Focus', 'Disabled'], reactProp: '— / disabled' }, { name: 'Label', type: 'TEXT', reactProp: 'label' }], nested: ['Radio Group uses auto layout of Radio instances'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 11 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Deployment strategy' },
        { name: 'orientation', type: 'select', options: ['vertical', 'horizontal'], default: 'vertical' },
        { name: 'error', type: 'text', default: '' },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => (
        <RadioGroup label={String(p.label)} defaultValue="rolling" orientation={p.orientation as never} error={String(p.error) || undefined} disabled={p.disabled as boolean}>
          <Radio value="rolling" label="Rolling" description="Replace instances gradually. No downtime." />
          <Radio value="blue-green" label="Blue/green" description="Switch traffic after the new version is healthy." />
          <Radio value="recreate" label="Recreate" description="Stop everything, then start. Causes downtime." />
        </RadioGroup>
      ),
      code: (p) => `<RadioGroup label="${p.label}" defaultValue="rolling"${p.orientation !== 'vertical' ? ` orientation="${p.orientation}"` : ''}>\n  <Radio value="rolling" label="Rolling" description="Replace instances gradually." />\n  <Radio value="blue-green" label="Blue/green" />\n  <Radio value="recreate" label="Recreate" />\n</RadioGroup>`,
    },
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Forms',
    tier: 'primitive',
    status: 'stable',
    version: '2.0.0',
    lastUpdated: '2026-06-11',
    owner: 'Forms Working Group',
    description: 'Turns a setting on or off immediately, without a save step.',
    whenToUse: ['Settings that take effect instantly (notifications, feature toggles).'],
    whenNotToUse: ['In forms that require submit: use Checkbox.'],
    dos: ['Label describes the setting, not the state ("Email notifications", not "On").', 'In settings lists, use labelPosition="start".'],
    donts: ["Don't use a switch when the change needs confirmation."],
    accessibility: { keyboard: [{ keys: 'Space / Enter', action: 'Toggles the switch.' }], notes: ['role="switch" with aria-checked; state is announced as on/off.', 'Clicking the label toggles, matching native checkbox behaviour.', 'Hit area extends 4px around the 36×20 track.'] },
    tokens: ['switch.'],
    figma: { componentSet: 'Switch', properties: [{ name: 'Checked', type: 'VARIANT', values: ['Off', 'On'], reactProp: 'checked' }, { name: 'State', type: 'VARIANT', values: ['Default', 'Focus', 'Disabled'], reactProp: '— / disabled' }, { name: 'Label', type: 'TEXT', reactProp: 'label' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 12 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Email notifications' },
        { name: 'description', type: 'text', default: 'Daily digest of activity in your workspace.' },
        { name: 'defaultChecked', label: 'On', type: 'boolean', default: true },
        { name: 'labelPosition', label: 'Label position', type: 'select', options: ['end', 'start'], default: 'end' },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => <Switch key={String(p.defaultChecked)} label={String(p.label)} description={String(p.description) || undefined} defaultChecked={p.defaultChecked as boolean} labelPosition={p.labelPosition as never} disabled={p.disabled as boolean} />,
      code: (p) => `<Switch\n  label="${p.label}"${p.description ? `\n  description="${p.description}"` : ''}${p.defaultChecked ? '\n  defaultChecked' : ''}${p.labelPosition !== 'end' ? `\n  labelPosition="${p.labelPosition}"` : ''}\n  onChange={(on) => save({ notifications: on })}\n/>`,
    },
  },
  {
    id: 'search-input',
    name: 'Search Input',
    category: 'Forms',
    tier: 'composite',
    status: 'stable',
    version: '1.3.0',
    lastUpdated: '2026-10-28',
    owner: 'Forms Working Group',
    description: 'Search field with magnifier, clear button, Escape-to-clear and Enter-to-submit. Wrapped in a search landmark.',
    whenToUse: ['Filtering a list or table.', 'Global or section search.'],
    whenNotToUse: ['Selecting from a known list: use Select or Combobox.'],
    dos: ['Use onChange for client-side filtering, onSearch for server queries.', 'In toolbars, keep a label with hideLabel.'],
    donts: ["Don't remove the clear button."],
    accessibility: { keyboard: [{ keys: 'Enter', action: 'Submits (onSearch).' }, { keys: 'Esc', action: 'Clears the value.' }], notes: ['role="search" landmark around the field.', 'Clear button has an accessible name and returns focus to the input.'] },
    tokens: ['input.'],
    figma: { ...fieldFigma('Search Input'), properties: [...fieldFigma('Search Input').properties, { name: 'Filled', type: 'BOOLEAN', reactProp: 'value !== ""', note: 'Shows the clear button.' }] },
    composedOf: ['Text Input (styles)', 'Form Field'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 11 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Search components' },
        { name: 'hideLabel', label: 'Hide label', type: 'boolean', default: true },
        { name: 'placeholder', type: 'text', default: 'Search components' },
        { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'medium' },
      ],
      render: (p) => <SearchInput label={String(p.label)} hideLabel={p.hideLabel as boolean} placeholder={String(p.placeholder)} size={p.size as never} defaultValue="" />,
      code: (p) => `<SearchInput\n  label="${p.label}"${p.hideLabel ? '\n  hideLabel' : ''}\n  placeholder="${p.placeholder}"\n  onChange={setQuery}\n/>`,
    },
  },
  {
    id: 'date-input',
    name: 'Date Input',
    category: 'Forms',
    tier: 'composite',
    status: 'stable',
    version: '1.1.0',
    lastUpdated: '2026-08-21',
    owner: 'Forms Working Group',
    description: 'Date entry built on <input type="date">: localised format, keyboard entry and the platform picker, with Atlas styling.',
    whenToUse: ['Single dates: due dates, birthdays, effective dates.'],
    whenNotToUse: ['Date ranges or availability calendars: use DatePicker (proposed).'],
    dos: ['Set min/max to prevent impossible dates.', 'Explain the expected date in helper text when context matters.'],
    donts: ["Don't split dates into three selects."],
    accessibility: { keyboard: [{ keys: '← →', action: 'Moves between day/month/year segments.' }, { keys: '↑ ↓', action: 'Changes the focused segment.' }], notes: ['Native control: segment semantics provided by the browser.', 'Shares Text Input field wiring.'] },
    tokens: ['input.'],
    figma: fieldFigma('Date Input'),
    composedOf: ['Text Input'],
    meta: { docs: 'partial', a11y: 'passed', adoption: 7 },
    playground: {
      controls: [
        { name: 'label', type: 'text', default: 'Contract start date' },
        { name: 'helperText', label: 'Helper text', type: 'text', default: 'Must be within the next 12 months.' },
        { name: 'error', label: 'Error message', type: 'text', default: '' },
        { name: 'required', type: 'boolean', default: false },
        { name: 'disabled', type: 'boolean', default: false },
      ],
      render: (p) => <DateInput label={String(p.label)} helperText={String(p.helperText) || undefined} error={String(p.error) || undefined} required={p.required as boolean} disabled={p.disabled as boolean} min="2026-01-01" max="2027-12-31" />,
      code: (p) => `<DateInput\n  label="${p.label}"${p.helperText ? `\n  helperText="${p.helperText}"` : ''}\n  min="2026-01-01"\n  max="2027-12-31"\n/>`,
    },
  },
];
