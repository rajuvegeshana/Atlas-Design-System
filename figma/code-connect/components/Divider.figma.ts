// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=28-138
// source=src/components/data-display/Divider/Divider.tsx
// component=Divider
import figma from 'figma'

const instance = figma.selectedInstance
const orientation = instance.getEnum('Orientation', { Horizontal: 'horizontal', Vertical: 'vertical' })
const hasLabel = instance.getEnum('Label', { False: false, True: true })
const labelText = instance.getString('Label text')

export default {
  example: figma.code`<Divider orientation="${orientation}"${hasLabel ? figma.code` label="${labelText}"` : ''} />`,
  imports: ['import { Divider } from "@atlas/design-system"'],
  id: 'divider',
  metadata: { nestable: true },
}
