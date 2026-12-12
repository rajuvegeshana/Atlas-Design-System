// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=9-141
// source=src/components/data-display/Avatar/Avatar.tsx
// component=Avatar
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('Size', { XSmall: 'xsmall', Small: 'small', Medium: 'medium', Large: 'large', XLarge: 'xlarge' })
const shape = instance.getEnum('Shape', { Circle: 'circle', Square: 'square' })
const status = instance.getBoolean('Status')
// Avatar derives initials from the full name, so the snippet asks for a name rather than the initials shown in Figma.

export default {
  example: figma.code`<Avatar name="Full name" size="${size}" shape="${shape}"${status ? ' status="online"' : ''} />`,
  imports: ['import { Avatar } from "@atlas/design-system"'],
  id: 'avatar',
  metadata: { nestable: true },
}
