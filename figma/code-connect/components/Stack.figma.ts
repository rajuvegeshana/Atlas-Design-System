// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=43-101
// source=src/components/layout/Stack/Stack.tsx
// component=Stack
import figma from 'figma'

const instance = figma.selectedInstance
const direction = instance.getEnum('Direction', { Vertical: 'vertical', Horizontal: 'horizontal' })
const gap = instance.getEnum('Gap', { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' })

export default {
  example: figma.code`<Stack direction="${direction}" gap="${gap}">
  {children}
</Stack>`,
  imports: ['import { Stack } from "@atlas/design-system"'],
  id: 'stack',
  metadata: { nestable: true },
}
