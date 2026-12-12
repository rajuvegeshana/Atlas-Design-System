// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=43-28
// source=src/components/layout/Container/Container.tsx
// component=Container
import figma from 'figma'

const instance = figma.selectedInstance
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large', Full: 'full' })

export default {
  example: figma.code`<Container size="${size}">
  {children}
</Container>`,
  imports: ['import { Container } from "@atlas/design-system"'],
  id: 'container',
  metadata: { nestable: true },
}
