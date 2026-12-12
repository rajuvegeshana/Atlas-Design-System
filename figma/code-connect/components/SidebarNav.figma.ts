// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=38-390
// source=src/components/navigation/SidebarNav/SidebarNav.tsx
// component=SidebarNav
import figma from 'figma'

const instance = figma.selectedInstance
const collapsed = instance.getEnum('Collapsed', { False: false, True: true })

export default {
  example: figma.code`<SidebarNav sections={sections} activeId={activeId} onNavigate={handleNavigate}${collapsed ? ' collapsed' : ''} />`,
  imports: ['import { SidebarNav } from "@atlas/design-system"'],
  id: 'sidebar-nav',
  metadata: { nestable: true },
}
