// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=32-203
// source=src/components/forms/DateInput/DateInput.tsx
// component=DateInput
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const hideLabel = !instance.getBoolean('Show label')
const required = instance.getBoolean('Required')
const helper = instance.getBoolean('Show helper') ? instance.getString('Helper text') : undefined
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Focus: 'default', Error: 'error', Disabled: 'disabled' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
// The calendar icon is built into DateInput; the value comes from the native date picker.

export default {
  example: figma.code`<DateInput
  label="${label}"${hideLabel ? '\n  hideLabel' : ''}
  size="${size}"${required ? '\n  required' : ''}${state === 'error' ? figma.code`
  error="${helper ?? 'Describe the problem'}"` : helper ? figma.code`
  helperText="${helper}"` : ''}${state === 'disabled' ? '\n  disabled' : ''}
/>`,
  imports: ['import { DateInput } from "@atlas/design-system"'],
  id: 'date-input',
  metadata: { nestable: true },
}
