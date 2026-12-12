// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=8-54
// source=src/components/forms/Checkbox/Checkbox.tsx
// component=Checkbox
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const value = instance.getEnum('Value', { Unchecked: 'unchecked', Checked: 'checked', Indeterminate: 'indeterminate' })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Focus: false, Disabled: true })

export default {
  example: figma.code`<Checkbox label="${label}"${value === 'checked' ? ' defaultChecked' : ''}${value === 'indeterminate' ? ' indeterminate' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Checkbox } from "@atlas/design-system"'],
  id: 'checkbox',
  metadata: { nestable: true },
}
