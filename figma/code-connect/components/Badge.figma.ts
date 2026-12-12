// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=9-110
// source=src/components/data-display/Badge/Badge.tsx
// component=Badge
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const dot = instance.getBoolean('Dot')
const tone = instance.getEnum('Tone', { Neutral: 'neutral', Brand: 'brand', Success: 'success', Warning: 'warning', Error: 'error', Info: 'info' })
const variant = instance.getEnum('Variant', { Subtle: 'subtle', Solid: 'solid', Outline: 'outline' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium' })

export default {
  example: figma.code`<Badge tone="${tone}" variant="${variant}" size="${size}"${dot ? ' dot' : ''}>
  ${label}
</Badge>`,
  imports: ['import { Badge } from "@atlas/design-system"'],
  id: 'badge',
  metadata: { nestable: true },
}
