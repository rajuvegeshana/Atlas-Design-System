// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=23-1622
// source=src/components/forms/SearchInput/SearchInput.tsx
// component=SearchInput
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const hideLabel = !instance.getBoolean('Show label')
const required = instance.getBoolean('Required')
const text = instance.getString('Value / placeholder')
const helper = instance.getBoolean('Show helper') ? instance.getString('Helper text') : undefined
const state = instance.getEnum('State', { Default: 'default', Hover: 'default', Focus: 'default', Error: 'error', Disabled: 'disabled' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium', Large: 'large' })
const filled = instance.getBoolean('Filled')
// The search icon is built into SearchInput, so the Leading icon toggle is not mapped.

export default {
  example: figma.code`<SearchInput
  label="${label}"${hideLabel ? '\n  hideLabel' : ''}
  size="${size}"
  onSearch={handleSearch}${filled ? figma.code`
  defaultValue="${text}"` : figma.code`
  placeholder="${text}"`}${required ? '\n  required' : ''}${state === 'error' ? figma.code`
  error="${helper ?? 'Describe the problem'}"` : helper ? figma.code`
  helperText="${helper}"` : ''}${state === 'disabled' ? '\n  disabled' : ''}
/>`,
  imports: ['import { SearchInput } from "@atlas/design-system"'],
  id: 'search-input',
  metadata: { nestable: true },
}
