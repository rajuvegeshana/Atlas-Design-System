// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=32-307
// source=src/components/forms/FormField/FormField.tsx
// component=FormField
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const required = instance.getBoolean('Required')
const helper = instance.getBoolean('Helper') ? instance.getString('Helper text') : undefined
const isError = instance.getEnum('State', { Default: false, Error: true })
const control = instance.getInstanceSwap('Control')
const controlCode = control && control.type === 'INSTANCE' ? control.executeTemplate().example : undefined

export default {
  example: figma.code`<FormField label="${label}"${required ? ' required' : ''}${isError ? figma.code` error="${helper ?? 'Describe the problem'}"` : helper ? figma.code` helperText="${helper}"` : ''}>
  ${controlCode}
</FormField>`,
  imports: ['import { FormField } from "@atlas/design-system"'],
  id: 'form-field',
  metadata: { nestable: true },
}
