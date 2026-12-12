// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=39-365
// source=src/components/navigation/NavigationMenu/NavigationMenu.tsx
// component=NavigationMenu
import figma from 'figma'

// Breakpoint and Mobile open are handled by CSS and internal state in code.

export default {
  example: figma.code`<NavigationMenu brand={brand} links={links} activeId={activeId} onNavigate={handleNavigate} actions={actions} />`,
  imports: ['import { NavigationMenu } from "@atlas/design-system"'],
  id: 'navigation-menu',
  metadata: { nestable: true },
}
