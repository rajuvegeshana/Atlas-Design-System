// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=33-248
// source=src/components/feedback/Dialog/Dialog.tsx
// component=Dialog
import figma from 'figma'

const instance = figma.selectedInstance
const tone = instance.getEnum('Tone', { Neutral: 'neutral', Info: 'info', Success: 'success', Warning: 'warning', Error: 'error' })
const titleNode = instance.findText('Title')
const title = titleNode.type === 'TEXT' ? titleNode.textContent : ''
const description = instance.getString('Description')
const primary = instance.findInstance('Primary action')
const primaryLabel = primary.type === 'INSTANCE' ? primary.getString('Label') : 'Confirm'
const secondary = instance.getBoolean('Secondary action') ? instance.findInstance('Secondary action') : undefined
const secondaryLabel = secondary && secondary.type === 'INSTANCE' ? secondary.getString('Label') : undefined

export default {
  example: figma.code`<Dialog
  open={open}
  onClose={handleClose}
  tone="${tone}"
  title="${title}"
  description="${description}"
  primaryAction={{ label: '${primaryLabel}', onClick: handlePrimary }}${secondaryLabel ? figma.code`
  secondaryAction={{ label: '${secondaryLabel}', onClick: handleClose }}` : '\n  secondaryAction={null}'}
/>`,
  imports: ['import { Dialog } from "@atlas/design-system"'],
  id: 'dialog',
  metadata: { nestable: false },
}
