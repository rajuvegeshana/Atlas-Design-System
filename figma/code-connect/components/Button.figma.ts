// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=6-812
// source=src/components/actions/Button/Button.tsx
// component=Button
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const variant = instance.getEnum('Variant', {
  Primary: 'primary',
  Secondary: 'secondary',
  Tertiary: 'tertiary',
  Outline: 'outline',
  Ghost: 'ghost',
  Destructive: 'destructive',
})
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
// Hover, Pressed and Focus are interaction states handled by CSS; only Disabled maps to a prop.
const disabled = instance.getEnum('State', { Default: false, Hover: false, Pressed: false, Focus: false, Disabled: true })
const loading = instance.getBoolean('Loading')
const leading = instance.getBoolean('Leading icon') ? instance.getInstanceSwap('Leading icon glyph') : undefined
const trailing = instance.getBoolean('Trailing icon') ? instance.getInstanceSwap('Trailing icon glyph') : undefined
const leadingIcon = leading && leading.type === 'INSTANCE' ? leading.executeTemplate().example : undefined
const trailingIcon = trailing && trailing.type === 'INSTANCE' ? trailing.executeTemplate().example : undefined

export default {
  example: figma.code`<Button variant="${variant}" size="${size}"${leadingIcon ? figma.code` leadingIcon={${leadingIcon}}` : ''}${trailingIcon ? figma.code` trailingIcon={${trailingIcon}}` : ''}${loading ? ' loading' : ''}${disabled ? ' disabled' : ''}>
  ${label}
</Button>`,
  imports: ['import { Button } from "@atlas/design-system"'],
  id: 'button',
  metadata: { nestable: true },
}
