// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=9-389
// source=src/components/feedback/Alert/Alert.tsx
// component=Alert
import figma from 'figma'

const instance = figma.selectedInstance
const tone = instance.getEnum('Tone', { Info: 'info', Success: 'success', Warning: 'warning', Error: 'error' })
const appearance = instance.getEnum('Appearance', { Inline: 'inline', Banner: 'banner' })
const title = instance.getBoolean('Show title') ? instance.getString('Title') : undefined
const message = instance.getString('Message')
const dismissible = instance.getBoolean('Dismissible')
const showActions = instance.getBoolean('Actions')
const buttons = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'button')
  .filter((node) => node.type === 'INSTANCE')
const button1 = buttons[0]?.executeTemplate().example
const button2 = buttons[1]?.executeTemplate().example

export default {
  example: figma.code`<Alert tone="${tone}" appearance="${appearance}"${title ? figma.code` title="${title}"` : ''}${dismissible ? ' dismissible onDismiss={handleDismiss}' : ''}${showActions ? figma.code` actions={<>${button1}${button2}</>}` : ''}>
  ${message}
</Alert>`,
  imports: ['import { Alert } from "@atlas/design-system"'],
  id: 'alert',
  metadata: { nestable: true },
}
