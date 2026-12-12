// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=35-85
// source=src/components/feedback/Notification/Notification.tsx
// component=Notification
import figma from 'figma'

const instance = figma.selectedInstance
function render(node: ReturnType<typeof instance.findInstance> | undefined) {
  return node && node.type === 'INSTANCE' ? node.executeTemplate().example : undefined
}

const title = instance.getString('Title')
const unread = instance.getEnum('Unread', { True: true, False: false })
const messageNode = instance.findText('Message')
const timeNode = instance.findText('Time')
const media = instance.getBoolean('Media') ? render(instance.findInstance('Media')) : undefined
const showActions = instance.getBoolean('Actions')
const buttons = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'button')
  .filter((node) => node.type === 'INSTANCE')
const button1 = buttons[0]?.executeTemplate().example
const button2 = buttons[1]?.executeTemplate().example

export default {
  example: figma.code`<Notification
  title="${title}"${messageNode.type === 'TEXT' ? figma.code`
  description="${messageNode.textContent}"` : ''}
  timestamp="${timeNode.type === 'TEXT' ? timeNode.textContent : ''}"${unread ? '\n  unread' : ''}${media ? figma.code`
  media={${media}}` : ''}${showActions ? figma.code`
  actions={<>${button1}${button2}</>}` : ''}
/>`,
  imports: ['import { Notification } from "@atlas/design-system"'],
  id: 'notification',
  metadata: { nestable: true },
}
