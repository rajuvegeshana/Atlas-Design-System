// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=31-1858
// source=src/components/actions/ButtonGroup/ButtonGroup.tsx
// component=ButtonGroup
import figma from 'figma'

const instance = figma.selectedInstance
const appearance = instance.getEnum('Appearance', { Spaced: 'spaced', Attached: 'attached' })
const orientation = instance.getEnum('Orientation', { Horizontal: 'horizontal', Vertical: 'vertical' })
const buttons = instance
  .findConnectedInstances((node) => node.codeConnectId() === 'button')
  .filter((node) => node.type === 'INSTANCE')
const b1 = buttons[0]?.executeTemplate().example
const b2 = buttons[1]?.executeTemplate().example
const b3 = buttons[2]?.executeTemplate().example
const b4 = buttons[3]?.executeTemplate().example

export default {
  example: figma.code`<ButtonGroup aria-label="Describe the group" appearance="${appearance}" orientation="${orientation}">
  ${b1}
  ${b2}${b3 ? figma.code`
  ${b3}` : ''}${b4 ? figma.code`
  ${b4}` : ''}
</ButtonGroup>`,
  imports: ['import { ButtonGroup } from "@atlas/design-system"'],
  id: 'button-group',
  metadata: { nestable: true },
}
