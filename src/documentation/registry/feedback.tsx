import { useState } from 'react';
import { Trash2, GitPullRequest, UserPlus } from 'lucide-react';
import { Alert, Button, useToast, Modal, Dialog, ConfirmationDialog, Drawer, Notification, NotificationList, TextInput, Select, Stack, DataList, Badge, Avatar } from '@/components';
import type { ComponentDoc } from './types';

const overlayA11y = (extra: string[] = []) => ({
  keyboard: [
    { keys: 'Tab / Shift+Tab', action: 'Cycles through focusable elements inside; focus cannot leave.' },
    { keys: 'Esc', action: 'Closes and returns focus to the element that opened it.' },
  ],
  notes: [
    'role="dialog" + aria-modal="true", labelled by the title and described by the description.',
    'Focus moves inside on open and is restored to the trigger on close.',
    'The rest of the page is made inert so screen reader virtual cursors cannot escape.',
    'Background scroll is locked (reference-counted for stacked overlays).',
    'Entrance motion is removed under prefers-reduced-motion via motion tokens.',
    ...extra,
  ],
});

function ToastDemo({ tone, title, description, withAction }: { tone: string; title: string; description: string; withAction: boolean }) {
  const toast = useToast();
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.show({ tone: tone as never, title, description: description || undefined, action: withAction ? { label: 'Undo', onClick: () => toast.show({ tone: 'info', title: 'Change undone' }) } : undefined })
      }
    >
      Show toast
    </Button>
  );
}

function ModalDemo({ size }: { size: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button leadingIcon={<UserPlus />} onClick={() => setOpen(true)}>Invite member</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        size={size as never}
        title="Invite a team member"
        description="They will receive an email with a link to join this workspace."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Send invite</Button>
          </>
        }
      >
        <Stack gap="md">
          <TextInput label="Email address" type="email" placeholder="name@company.com" required />
          <Select label="Role" defaultValue="editor" options={[{ value: 'viewer', label: 'Viewer' }, { value: 'editor', label: 'Editor' }, { value: 'admin', label: 'Admin' }]} />
        </Stack>
      </Modal>
    </>
  );
}

function DialogDemo({ tone }: { tone: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Publish changes</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        tone={tone as never}
        title="Publish to production?"
        description="12 changes will go live for all users in the EU region. You can roll back from the release history."
        primaryAction={{ label: 'Publish', onClick: () => setOpen(false) }}
      />
    </>
  );
}

function ConfirmDemo({ typeToConfirm }: { typeToConfirm: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="destructive" leadingIcon={<Trash2 />} onClick={() => setOpen(true)}>Delete project</Button>
      <ConfirmationDialog
        open={open}
        onCancel={() => setOpen(false)}
        onConfirm={() => new Promise<void>((r) => setTimeout(() => { r(); setOpen(false); }, 900))}
        title="Delete “Atlas Billing”?"
        description="This permanently deletes the project, its 4 environments and all deployment history. This cannot be undone."
        confirmLabel="Delete project"
        confirmationText={typeToConfirm ? 'Atlas Billing' : undefined}
      />
    </>
  );
}

function DrawerDemo({ side, size }: { side: string; size: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>View member details</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side as never}
        size={size as never}
        title="Priya Raman"
        description="Admin · Platform team"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
            <Button onClick={() => setOpen(false)}>Edit role</Button>
          </>
        }
      >
        <Stack gap="lg">
          <Avatar name="Priya Raman" size="xlarge" status="online" />
          <DataList orientation="vertical" items={[{ label: 'Email', value: 'priya@example.com' }, { label: 'Role', value: <Badge tone="brand">Admin</Badge> }, { label: 'Member since', value: 'March 2024' }]} />
        </Stack>
      </Drawer>
    </>
  );
}

export const feedbackDocs: ComponentDoc[] = [
  {
    id: 'alert',
    name: 'Alert',
    category: 'Feedback',
    tier: 'primitive',
    status: 'stable',
    version: '2.3.0',
    lastUpdated: '2026-10-30',
    owner: 'Core Components',
    description: 'A persistent, contextual message about the state of a page or section, in four tones. Inline or full-width banner.',
    whenToUse: ['Form-level errors or success after submit.', 'System status affecting the page (maintenance, limits).'],
    whenNotToUse: ['Brief confirmation of a completed action: use Toast.', 'Decisions that must be made now: use Dialog.'],
    dos: ['Put the most important information in the title.', 'Offer a way to resolve the issue via actions.', 'Use `live="assertive"` only for errors that block progress.'],
    donts: ["Don't stack several alerts; consolidate.", "Don't make critical errors dismissible."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Reaches actions and the dismiss button.' }], notes: ['Tone is also conveyed in visually hidden text ("Error:").', '`live` maps to role="status" (polite) or role="alert" (assertive); static alerts have no live role to avoid noise on page load.', 'Title/text colours meet 4.5:1 on tinted backgrounds in both themes.'] },
    tokens: ['alert.', 'color.feedback.'],
    figma: { componentSet: 'Alert', properties: [{ name: 'Tone', type: 'VARIANT', values: ['Info', 'Success', 'Warning', 'Error'], reactProp: 'tone' }, { name: 'Appearance', type: 'VARIANT', values: ['Inline', 'Banner'], reactProp: 'appearance' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }, { name: 'Show title', type: 'BOOLEAN', reactProp: 'title (presence)' }, { name: 'Message', type: 'TEXT', reactProp: 'children' }, { name: 'Actions', type: 'BOOLEAN', reactProp: 'actions' }, { name: 'Dismissible', type: 'BOOLEAN', reactProp: 'dismissible' }], nested: ['Button', 'Icon (Lucide)'] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 14 },
    playground: {
      controls: [
        { name: 'tone', type: 'select', options: ['info', 'success', 'warning', 'error'], default: 'warning' },
        { name: 'title', type: 'text', default: 'Your trial ends in 3 days' },
        { name: 'children', label: 'Message', type: 'text', default: 'Add a payment method to keep access to your projects.' },
        { name: 'appearance', type: 'select', options: ['inline', 'banner'], default: 'inline' },
        { name: 'actions', type: 'boolean', default: true },
        { name: 'dismissible', type: 'boolean', default: true },
      ],
      render: (p) => (
        <Alert key={JSON.stringify(p)} tone={p.tone as never} title={String(p.title) || undefined} appearance={p.appearance as never} dismissible={p.dismissible as boolean} actions={p.actions ? <><Button size="small">Add payment method</Button><Button size="small" variant="ghost">Compare plans</Button></> : undefined}>
          {String(p.children)}
        </Alert>
      ),
      code: (p) => `<Alert\n  tone="${p.tone}"\n  title="${p.title}"${p.appearance !== 'inline' ? `\n  appearance="${p.appearance}"` : ''}${p.dismissible ? '\n  dismissible' : ''}${p.actions ? '\n  actions={<Button size="small">Add payment method</Button>}' : ''}\n>\n  ${p.children}\n</Alert>`,
    },
  },
  {
    id: 'toast',
    name: 'Toast',
    category: 'Feedback',
    tier: 'composite',
    status: 'stable',
    version: '2.0.0',
    lastUpdated: '2026-09-09',
    owner: 'Core Components',
    description: 'Brief, non-blocking confirmation of an action, shown in a live region. Mounted once with ToastProvider and triggered via useToast().',
    whenToUse: ['Confirming an action completed ("Invite sent").', 'Offering a short undo window.'],
    whenNotToUse: ['Errors the user must fix: use inline errors or Alert.', 'Anything that must be read later: use Notification.'],
    dos: ['Keep to one short sentence.', 'Offer Undo instead of a confirmation dialog for reversible actions.'],
    donts: ["Don't put links to critical information in a toast.", "Don't show more than 3 at once (enforced)."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Toasts are reachable in DOM order; they never steal focus.' }], notes: ['Rendered in an aria-live="polite" region; errors use role="alert".', 'Auto-dismiss pauses on hover and focus (WCAG 2.2.1 Timing Adjustable).', 'Error toasts persist until dismissed by default.'] },
    tokens: ['toast.'],
    figma: { componentSet: 'Toast', properties: [{ name: 'Tone', type: 'VARIANT', values: ['Info', 'Success', 'Warning', 'Error'], reactProp: 'tone' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }, { name: 'Description', type: 'BOOLEAN', reactProp: 'description' }, { name: 'Action', type: 'BOOLEAN', reactProp: 'action' }] },
    meta: { docs: 'complete', a11y: 'passed', adoption: 12 },
    playground: {
      controls: [
        { name: 'tone', type: 'select', options: ['success', 'info', 'warning', 'error'], default: 'success' },
        { name: 'title', type: 'text', default: 'Invite sent to amara@example.com' },
        { name: 'description', type: 'text', default: '' },
        { name: 'withAction', label: 'Undo action', type: 'boolean', default: true },
      ],
      render: (p) => <ToastDemo tone={String(p.tone)} title={String(p.title)} description={String(p.description)} withAction={p.withAction as boolean} />,
      code: (p) => `const toast = useToast();\n\ntoast.show({\n  tone: '${p.tone}',\n  title: '${p.title}',${p.withAction ? "\n  action: { label: 'Undo', onClick: undoInvite }," : ''}\n});`,
    },
  },
  {
    id: 'modal',
    name: 'Modal',
    category: 'Feedback',
    tier: 'composite',
    status: 'stable',
    version: '3.0.0',
    lastUpdated: '2026-11-18',
    owner: 'Core Components',
    description: 'General-purpose modal container for focused tasks with free-form content (short forms, previews). Built on the internal Overlay primitive.',
    whenToUse: ['Short, self-contained tasks that should not lose page context.'],
    whenNotToUse: ['Simple yes/no decisions: use Dialog.', 'Long or multi-step flows: use a page.', 'Content that benefits from seeing the page: use Drawer.'],
    dos: ['Keep the footer actions consistent: secondary then primary.', 'Use size="small" for forms with 1–3 fields.'],
    donts: ["Don't open a modal from a modal.", "Don't hide the close button unless the footer offers a clear exit."],
    accessibility: overlayA11y(['On mobile, the modal becomes a bottom sheet and footer buttons stack full-width.']),
    tokens: ['modal.'],
    figma: { componentSet: 'Modal', properties: [{ name: 'Size', type: 'VARIANT', values: ['Small', 'Medium', 'Large'], reactProp: 'size' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }, { name: 'Description', type: 'BOOLEAN', reactProp: 'description' }, { name: 'Footer', type: 'BOOLEAN', reactProp: 'footer' }, { name: 'Content', type: 'INSTANCE_SWAP', reactProp: 'children', note: 'Slot: swap "Modal / Content slot" for a local content component.' }], nested: ['Icon Button (close)', 'Button'] },
    composedOf: ['Overlay (internal)', 'Icon Button'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 13 },
    playground: { controls: [{ name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'small' }], render: (p) => <ModalDemo size={String(p.size)} />, code: (p) => `<Modal\n  open={open}\n  onClose={() => setOpen(false)}\n  size="${p.size}"\n  title="Invite a team member"\n  description="They will receive an email…"\n  footer={<>\n    <Button variant="outline" onClick={close}>Cancel</Button>\n    <Button onClick={send}>Send invite</Button>\n  </>}\n>\n  <TextInput label="Email address" type="email" required />\n</Modal>` },
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'Feedback',
    tier: 'composite',
    status: 'stable',
    version: '3.0.0',
    lastUpdated: '2026-11-18',
    owner: 'Core Components',
    description: 'A structured decision prompt: title, one or two sentences, a primary and a secondary action. Composes Modal.',
    whenToUse: ['Confirming a significant but reversible action.', 'Asking the user to choose between two paths.'],
    whenNotToUse: ['Destructive, irreversible actions: use ConfirmationDialog.', 'Rich content or forms: use Modal.'],
    dos: ['Make the primary label repeat the action ("Publish"), never "OK".', 'State the consequence in the description.'],
    donts: ["Don't use for information only; use Alert or Toast."],
    accessibility: overlayA11y(['Initial focus goes to the secondary (safe) action.']),
    tokens: ['modal.'],
    figma: { componentSet: 'Dialog', properties: [{ name: 'Tone', type: 'VARIANT', values: ['Neutral', 'Info', 'Success', 'Warning', 'Error'], reactProp: 'tone' }, { name: 'Description', type: 'TEXT', reactProp: 'description' }, { name: 'Secondary action', type: 'BOOLEAN', reactProp: 'secondaryAction' }], nested: ['Title text differs per tone; edit it on the instance', 'Primary action: exposed Button instance (set its Label)'] },
    composedOf: ['Modal', 'Button'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 10 },
    playground: { controls: [{ name: 'tone', type: 'select', options: ['neutral', 'info', 'success', 'warning', 'error'], default: 'info' }], render: (p) => <DialogDemo tone={String(p.tone)} />, code: (p) => `<Dialog\n  open={open}\n  onClose={close}\n  tone="${p.tone}"\n  title="Publish to production?"\n  description="12 changes will go live for all users in the EU region."\n  primaryAction={{ label: 'Publish', onClick: publish }}\n/>` },
  },
  {
    id: 'confirmation-dialog',
    name: 'Confirmation Dialog',
    category: 'Feedback',
    tier: 'pattern',
    status: 'stable',
    version: '1.2.0',
    lastUpdated: '2026-11-18',
    owner: 'Core Components',
    description: 'Confirmation for consequential, usually destructive actions. alertdialog role, safe default focus, optional type-to-confirm and async loading.',
    whenToUse: ['Irreversible deletes, revoking access, cancelling subscriptions.'],
    whenNotToUse: ['Reversible actions: perform them and offer Undo in a Toast.'],
    dos: ['Name the object being affected in the title.', 'Use type-to-confirm only for high-impact actions (it adds friction deliberately).'],
    donts: ["Don't use \"Are you sure?\" as the title.", "Don't make the destructive button the default focus."],
    accessibility: overlayA11y(['role="alertdialog"; scrim click does not dismiss.', 'Focus starts on Cancel; Enter on the dialog does not confirm.', 'Confirm button announces loading while async onConfirm resolves.']),
    tokens: ['modal.', 'button.destructive'],
    figma: { componentSet: 'Confirmation Dialog', properties: [{ name: 'Intent', type: 'VARIANT', values: ['Destructive', 'Neutral'], reactProp: 'intent' }, { name: 'Type to confirm', type: 'VARIANT', values: ['False', 'True'], reactProp: 'confirmationText', note: 'True adds the input and shows the confirm button disabled until the text matches.' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }], nested: ['Confirm action: exposed Button instance (set its Label)'] },
    composedOf: ['Overlay (internal)', 'Button', 'Text Input'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 8 },
    playground: { controls: [{ name: 'typeToConfirm', label: 'Type to confirm', type: 'boolean', default: true }], render: (p) => <ConfirmDemo typeToConfirm={p.typeToConfirm as boolean} />, code: (p) => `<ConfirmationDialog\n  open={open}\n  onCancel={close}\n  onConfirm={deleteProject}\n  title="Delete “Atlas Billing”?"\n  description="This permanently deletes the project… This cannot be undone."\n  confirmLabel="Delete project"${p.typeToConfirm ? '\n  confirmationText="Atlas Billing"' : ''}\n/>` },
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'Feedback',
    tier: 'composite',
    status: 'stable',
    version: '2.1.0',
    lastUpdated: '2026-10-14',
    owner: 'Core Components',
    description: 'Edge-docked modal panel for secondary tasks that benefit from page context: record details, filters, mobile navigation.',
    whenToUse: ['Inspecting a row without leaving the table.', 'Filter panels.', 'Navigation on mobile.'],
    whenNotToUse: ['Quick decisions: use Dialog.'],
    dos: ['Keep the drawer focused on one object or task.'],
    donts: ["Don't nest drawers."],
    accessibility: overlayA11y(['Logical sides (start/end) respect right-to-left layouts.']),
    tokens: ['drawer.', 'modal.'],
    figma: { componentSet: 'Drawer', properties: [{ name: 'Side', type: 'VARIANT', values: ['Start', 'End'], reactProp: 'side' }, { name: 'Size', type: 'VARIANT', values: ['Small', 'Medium', 'Large'], reactProp: 'size' }, { name: 'Footer', type: 'BOOLEAN', reactProp: 'footer' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }, { name: 'Content', type: 'INSTANCE_SWAP', reactProp: 'children', note: 'Slot: same content slot as Modal.' }] },
    composedOf: ['Overlay (internal)', 'Icon Button'],
    meta: { docs: 'complete', a11y: 'passed', adoption: 9 },
    playground: {
      controls: [
        { name: 'side', type: 'select', options: ['end', 'start'], default: 'end' },
        { name: 'size', type: 'select', options: ['small', 'medium', 'large'], default: 'small' },
      ],
      render: (p) => <DrawerDemo side={String(p.side)} size={String(p.size)} />,
      code: (p) => `<Drawer\n  open={open}\n  onClose={close}${p.side !== 'end' ? `\n  side="${p.side}"` : ''}${p.size !== 'small' ? `\n  size="${p.size}"` : ''}\n  title="Priya Raman"\n  description="Admin · Platform team"\n>\n  <DataList items={details} />\n</Drawer>`,
    },
  },
  {
    id: 'notification',
    name: 'Notification',
    category: 'Feedback',
    tier: 'composite',
    status: 'experimental',
    version: '0.6.0',
    lastUpdated: '2026-12-04',
    owner: 'Collaboration',
    description: 'A persistent entry in a notification centre or inbox, with unread state, source media, timestamp and inline actions.',
    whenToUse: ['Activity feeds and inboxes the user reviews later.'],
    whenNotToUse: ['Immediate feedback for the current action: use Toast.'],
    dos: ['Lead with who did what to which object.', 'Provide machine-readable dateTime for timestamps.'],
    donts: ["Don't mark items read automatically on render."],
    accessibility: { keyboard: [{ keys: 'Tab', action: 'Focuses the title link, then inline actions.' }], notes: ['Unread state is announced via visually hidden text, not only the dot.', 'List uses role="feed". Experimental: feed keyboard shortcuts (Page Up/Down) not yet implemented.'] },
    tokens: ['notification.'],
    figma: { componentSet: 'Notification', properties: [{ name: 'Unread', type: 'VARIANT', values: ['True', 'False'], reactProp: 'unread' }, { name: 'Actions', type: 'BOOLEAN', reactProp: 'actions' }, { name: 'Media', type: 'BOOLEAN', reactProp: 'media', note: 'Shows an exposed Avatar instance; swap or edit it on the instance.' }, { name: 'Title', type: 'TEXT', reactProp: 'title' }] },
    composedOf: ['Avatar', 'Button'],
    meta: { docs: 'partial', a11y: 'in-review', adoption: 3 },
    playground: {
      controls: [
        { name: 'unread', type: 'boolean', default: true },
        { name: 'actions', type: 'boolean', default: true },
      ],
      render: (p) => (
        <NotificationList label="Recent notifications">
          <Notification
            unread={p.unread as boolean}
            media={<Avatar name="Jonas Weber" size="medium" decorative />}
            title="Jonas Weber requested your review on “Migrate tokens to v2”"
            description="3 files changed in atlas-tokens"
            timestamp="12 minutes ago"
            dateTime="2026-12-10T13:50:00Z"
            href="#pr"
            actions={p.actions ? <><Button size="small" variant="outline">Review</Button><Button size="small" variant="ghost">Dismiss</Button></> : undefined}
          />
          <Notification media={<Avatar name="System" size="medium" decorative />} title="Atlas 1.4.0 was released" description="Adds Split Button (experimental) and dark-mode elevation fixes." timestamp="Yesterday" href="#release" />
          <Notification media={<GitPullRequest />} title="Proposal “Combobox” moved to Design review" timestamp="2 days ago" href="#proposal" />
        </NotificationList>
      ),
      code: (p) => `<NotificationList label="Recent notifications">\n  <Notification${p.unread ? '\n    unread' : ''}\n    media={<Avatar name="Jonas Weber" decorative />}\n    title="Jonas Weber requested your review"\n    timestamp="12 minutes ago"\n    dateTime="2026-12-10T13:50:00Z"\n    href="/reviews/482"\n  />\n</NotificationList>`,
    },
  },
];
