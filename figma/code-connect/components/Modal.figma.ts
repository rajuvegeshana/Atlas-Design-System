// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=33-111
// source=src/components/feedback/Modal/Modal.tsx
// component=Modal
import figma from 'figma'

const instance = figma.selectedInstance
function render(node: ReturnType<typeof instance.findInstance> | undefined) {
  return node && node.type === 'INSTANCE' ? node.executeTemplate().example : undefined
}

const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
const title = instance.getString('Title')
const descriptionNode = instance.getBoolean('Description') ? instance.findText('Description') : undefined
const description = descriptionNode && descriptionNode.type === 'TEXT' ? descriptionNode.textContent : undefined
const showFooter = instance.getBoolean('Footer')
const secondary = render(instance.findInstance('Secondary action'))
const primary = render(instance.findInstance('Primary action'))
const content = instance.getInstanceSwap('Content')
const contentCode = content && content.type === 'INSTANCE' ? content.executeTemplate().example : undefined

export default {
  example: figma.code`<Modal
  open={open}
  onClose={handleClose}
  size="${size}"
  title="${title}"${description ? figma.code`
  description="${description}"` : ''}${showFooter ? figma.code`
  footer={<>${secondary}${primary}</>}` : ''}
>
  ${contentCode}
</Modal>`,
  imports: ['import { Modal } from "@atlas/design-system"'],
  id: 'modal',
  metadata: { nestable: false },
}
