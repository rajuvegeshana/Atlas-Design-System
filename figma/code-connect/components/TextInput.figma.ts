// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=7-179
// source=src/components/forms/TextInput/TextInput.tsx
// component=TextInput
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const hideLabel = !instance.getBoolean('Show label')
const required = instance.getBoolean('Required')
const text = instance.getString('Value / placeholder')
const helper = instance.getBoolean('Show helper') ? instance.getString('Helper text') : undefined
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Focus: 'default', Error: 'error', Disabled: 'disabled' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
const leading = instance.getBoolean('Leading icon') ? instance.getInstanceSwap('Leading icon glyph') : undefined
const leadingIcon = leading && leading.type === 'INSTANCE' ? leading.executeTemplate().example : undefined

export default {
  example: figma.code`<TextInput
  label="${label}"${hideLabel ? '\n  hideLabel' : ''}
  size="${size}"${leadingIcon ? figma.code`
  leadingIcon={${leadingIcon}}` : ''}\n  placeholder="${text}"${required ? '\n  required' : ''}${state === 'error' ? figma.code`
  error="${helper ?? 'Describe the problem'}"` : helper ? figma.code`
  helperText="${helper}"` : ''}${state === 'disabled' ? '\n  disabled' : ''}
/>`,
  imports: ['import { TextInput } from "@atlas/design-system"'],
  id: 'text-input',
  metadata: { nestable: true },
}
