// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=43-246
// source=src/components/layout/Panel/Panel.tsx
// component=Panel
import figma from 'figma'

const instance = figma.selectedInstance
function render(node: ReturnType<typeof instance.findInstance> | undefined) {
  return node && node.type === 'INSTANCE' ? node.executeTemplate().example : undefined
}

const title = instance.getString('Title')
const collapsible = instance.getBoolean('Collapsible')
const collapsed = instance.getEnum('Collapsed', { False: false, True: true })
const flush = instance.getEnum('Flush', { False: false, True: true })
const actions = instance.getBoolean('Actions') ? render(instance.findInstance('Actions')) : undefined
const showFooter = instance.getBoolean('Footer')
const content = instance.getInstanceSwap('Content')
const contentCode = content && content.type === 'INSTANCE' ? content.executeTemplate().example : undefined
const footerButtons = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'button' && node.name !== 'Actions')
  .filter((node) => node.type === 'INSTANCE')
const cancel = footerButtons[0]?.executeTemplate().example
const save = footerButtons[1]?.executeTemplate().example

export default {
  example: figma.code`<Panel
  title="${title}"${collapsible ? '\n  collapsible' : ''}${collapsed ? '\n  defaultCollapsed' : ''}${flush ? '\n  flush' : ''}${actions ? figma.code`
  actions={${actions}}` : ''}${showFooter && !collapsed ? figma.code`
  footer={<>${cancel}${save}</>}` : ''}
>
  ${contentCode}
</Panel>`,
  imports: ['import { Panel } from "@atlas/design-system"'],
  id: 'panel',
  metadata: { nestable: true },
}
