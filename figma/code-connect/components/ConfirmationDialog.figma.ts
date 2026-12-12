// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=33-382
// source=src/components/feedback/ConfirmationDialog/ConfirmationDialog.tsx
// component=ConfirmationDialog
import figma from 'figma'

const instance = figma.selectedInstance
const intent = instance.getEnum('Intent', { Destructive: 'destructive', Neutral: 'neutral' })
const typeToConfirm = instance.getEnum('Type to confirm', { False: false, True: true })
const title = instance.getString('Title')
const descriptionNode = instance.findText('Description')
const description = descriptionNode.type === 'TEXT' ? descriptionNode.textContent : ''
const primary = instance.findInstance('Primary action')
const confirmLabel = primary.type === 'INSTANCE' ? primary.getString('Label') : 'Confirm'
const secondary = instance.findInstance('Secondary action')
const cancelLabel = secondary.type === 'INSTANCE' ? secondary.getString('Label') : 'Cancel'

export default {
  example: figma.code`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handleConfirm}
  intent="${intent}"
  title="${title}"
  description="${description}"
  confirmLabel="${confirmLabel}"
  cancelLabel="${cancelLabel}"${typeToConfirm ? '\n  confirmationText={resourceName}' : ''}
/>`,
  imports: ['import { ConfirmationDialog } from "@atlas/design-system"'],
  id: 'confirmation-dialog',
  metadata: { nestable: false },
}
