// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=28-130
// source=src/components/data-display/Skeleton/Skeleton.tsx
// component=Skeleton
import figma from 'figma'

const instance = figma.selectedInstance
const shape = instance.getEnum('Shape', { Text: 'text', Rectangle: 'rectangle', Circle: 'circle' })
const lines = instance.getEnum('Lines', { '1': 1, '2': 2, '3': 3 })

export default {
  example: figma.code`<Skeleton shape="${shape}"${shape === 'text' && lines !== 1 ? figma.code` lines={${String(lines)}}` : ''} />`,
  imports: ['import { Skeleton } from "@atlas/design-system"'],
  id: 'skeleton',
  metadata: { nestable: true },
}
