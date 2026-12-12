// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=23-1126
// source=src/components/actions/Link/Link.tsx
// component=Link
import figma from 'figma'

const instance = figma.selectedInstance
const text = instance.getString('Text')
const variant = instance.getEnum('Variant', { Inline: 'inline', Standalone: 'standalone' })
const external = instance.getBoolean('External')

export default {
  example: figma.code`<Link href="/path" variant="${variant}"${external ? ' external' : ''}>
  ${text}
</Link>`,
  imports: ['import { Link } from "@atlas/design-system"'],
  id: 'link',
  metadata: { nestable: true },
}
