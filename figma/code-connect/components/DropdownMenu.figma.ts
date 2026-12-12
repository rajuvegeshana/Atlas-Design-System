// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=30-61
// source=src/components/navigation/DropdownMenu/DropdownMenu.tsx
// component=DropdownMenu
import figma from 'figma'

// The Figma Menu shows the open panel. Items come from data in code; the trigger is any Button.

export default {
  example: figma.code`<DropdownMenu trigger={<Button variant="secondary">Options</Button>} items={menuItems} />`,
  imports: ['import { DropdownMenu, Button } from "@atlas/design-system"'],
  id: 'dropdown-menu',
  metadata: { nestable: true },
}
