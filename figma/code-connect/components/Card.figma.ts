// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=9-538
// source=src/components/data-display/Card/Card.tsx
// component=Card
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('Variant', { Outlined: 'outlined', Elevated: 'elevated', Filled: 'filled' })
const padding = instance.getEnum('Padding', { Default: 'default', Compact: 'compact' })
const showHeader = instance.getBoolean('Show header')
const title = instance.getString('Title')
const subtitle = instance.getBoolean('Show subtitle') ? instance.getString('Subtitle') : undefined
const body = instance.getString('Body')
const showFooter = instance.getBoolean('Show footer')
const buttons = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'button')
  .filter((node) => node.type === 'INSTANCE')
const button1 = buttons[0]?.executeTemplate().example
const button2 = buttons[1]?.executeTemplate().example

export default {
  example: figma.code`<Card variant="${variant}" padding="${padding}">${showHeader ? figma.code`
  <CardHeader title="${title}"${subtitle ? figma.code` subtitle="${subtitle}"` : ''} />` : ''}
  <CardBody>${body}</CardBody>${showFooter ? figma.code`
  <CardFooter>
    ${button1}
    ${button2}
  </CardFooter>` : ''}
</Card>`,
  imports: ['import { Card, CardHeader, CardBody, CardFooter } from "@atlas/design-system"'],
  id: 'card',
  metadata: { nestable: true },
}
