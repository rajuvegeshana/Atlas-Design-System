// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=31-1520
// source=src/components/actions/SplitButton/SplitButton.tsx
// component=SplitButton
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('Variant', { Primary: 'primary', Secondary: 'secondary', Tertiary: 'tertiary', Outline: 'outline' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
// The main action is an exposed Button instance; its Label is the Split Button label.
const action = instance.findInstance('Action')
const label = action && action.type === 'INSTANCE' ? action.getString('Label') : 'Action'
// "Open" previews the menu in Figma; in code the menu opens on interaction.

export default {
  example: figma.code`<SplitButton variant="${variant}" size="${size}" onClick={handlePrimaryAction} items={menuItems}>
  ${label}
</SplitButton>`,
  imports: ['import { SplitButton } from "@atlas/design-system"'],
  id: 'split-button',
  metadata: { nestable: true },
}
