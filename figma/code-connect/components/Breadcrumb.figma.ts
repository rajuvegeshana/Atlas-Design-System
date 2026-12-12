// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=25-72
// source=src/components/navigation/Breadcrumb/Breadcrumb.tsx
// component=Breadcrumb
import figma from 'figma'

const instance = figma.selectedInstance
const levels = instance.getEnum('Levels', { '2': 'all', '3': 'all', '4': 'all', Collapsed: 'collapsed' })
// Breakpoint is handled by CSS in code, so it is not mapped.

export default {
  example: figma.code`<Breadcrumb items={items}${levels === 'collapsed' ? ' maxItems={3}' : ''} />`,
  imports: ['import { Breadcrumb } from "@atlas/design-system"'],
  id: 'breadcrumb',
  metadata: { nestable: true },
}
