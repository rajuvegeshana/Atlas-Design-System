// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=43-104
// source=src/components/layout/Section/Section.tsx
// component=Section
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('Title')
const eyebrow = instance.getBoolean('Eyebrow') ? instance.getString('Eyebrow text') : undefined
const description = instance.getBoolean('Description') ? instance.getString('Description text') : undefined
const showActions = instance.getBoolean('Actions')
const buttons = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'button')
  .filter((node) => node.type === 'INSTANCE')
const button1 = buttons[0]?.executeTemplate().example
const button2 = buttons[1]?.executeTemplate().example

export default {
  example: figma.code`<Section
  title="${title}"${eyebrow ? figma.code`
  eyebrow="${eyebrow}"` : ''}${description ? figma.code`
  description="${description}"` : ''}${showActions ? figma.code`
  actions={<>${button1}${button2}</>}` : ''}
>
  {children}
</Section>`,
  imports: ['import { Section } from "@atlas/design-system"'],
  id: 'section',
  metadata: { nestable: true },
}
