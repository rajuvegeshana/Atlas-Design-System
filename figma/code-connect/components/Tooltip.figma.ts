// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=26-68
// source=src/components/data-display/Tooltip/Tooltip.tsx
// component=Tooltip
import figma from 'figma'

const instance = figma.selectedInstance
const content = instance.getString('Content')
const placement = instance.getEnum('Placement', { Top: 'top', Bottom: 'bottom', Start: 'start', End: 'end' })

export default {
  example: figma.code`<Tooltip content="${content}" placement="${placement}">
  {triggerElement}
</Tooltip>`,
  imports: ['import { Tooltip } from "@atlas/design-system"'],
  id: 'tooltip',
  metadata: { nestable: true },
}
