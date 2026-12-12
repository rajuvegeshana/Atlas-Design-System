// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=23-980
// source=src/components/actions/IconButton/IconButton.tsx
// component=IconButton
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('Variant', {
  Primary: 'primary',
  Secondary: 'secondary',
  Tertiary: 'tertiary',
  Outline: 'outline',
  Ghost: 'ghost',
  Destructive: 'destructive',
})
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Focus: false, Disabled: true })
const glyph = instance.getInstanceSwap('Icon')
const icon = glyph && glyph.type === 'INSTANCE' ? glyph.executeTemplate().example : undefined
// The Figma component has no text for the accessible name, so the snippet asks for one.

export default {
  example: figma.code`<IconButton icon={${icon}} label="Describe the action" variant="${variant}" size="${size}"${disabled ? ' disabled' : ''} />`,
  imports: ['import { IconButton } from "@atlas/design-system"'],
  id: 'icon-button',
  metadata: { nestable: true },
}
