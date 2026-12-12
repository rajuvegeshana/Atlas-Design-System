// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=34-349
// source=src/components/feedback/Drawer/Drawer.tsx
// component=Drawer
import figma from 'figma'

const instance = figma.selectedInstance
function render(node: ReturnType<typeof instance.findInstance> | undefined) {
  return node && node.type === 'INSTANCE' ? node.executeTemplate().example : undefined
}

const side = instance.getEnum('Side', { Start: 'start', End: 'end' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
const title = instance.getString('Title')
const showFooter = instance.getBoolean('Footer')
const secondary = render(instance.findInstance('Secondary action'))
const primary = render(instance.findInstance('Primary action'))
const content = instance.getInstanceSwap('Content')
const contentCode = content && content.type === 'INSTANCE' ? content.executeTemplate().example : undefined

export default {
  example: figma.code`<Drawer
  open={open}
  onClose={handleClose}
  side="${side}"
  size="${size}"
  title="${title}"${showFooter ? figma.code`
  footer={<>${secondary}${primary}</>}` : ''}
>
  ${contentCode}
</Drawer>`,
  imports: ['import { Drawer } from "@atlas/design-system"'],
  id: 'drawer',
  metadata: { nestable: false },
}
