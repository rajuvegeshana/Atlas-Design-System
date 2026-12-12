// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=23-1297
// source=src/components/forms/Select/Select.tsx
// component=Select
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const hideLabel = !instance.getBoolean('Show label')
const required = instance.getBoolean('Required')
const text = instance.getString('Value / placeholder')
const helper = instance.getBoolean('Show helper') ? instance.getString('Helper text') : undefined
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Focus: 'default', Error: 'error', Disabled: 'disabled' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })

export default {
  example: figma.code`<Select
  label="${label}"${hideLabel ? '\n  hideLabel' : ''}
  size="${size}"
  options={options}\n  placeholder="${text}"${required ? '\n  required' : ''}${state === 'error' ? figma.code`
  error="${helper ?? 'Describe the problem'}"` : helper ? figma.code`
  helperText="${helper}"` : ''}${state === 'disabled' ? '\n  disabled' : ''}
/>`,
  imports: ['import { Select } from "@atlas/design-system"'],
  id: 'select',
  metadata: { nestable: true },
}
