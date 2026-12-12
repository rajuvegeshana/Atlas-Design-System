// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=8-83
// source=src/components/forms/Radio/Radio.tsx
// component=Radio
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const selected = instance.getEnum('Selected', { Off: false, On: true })
const disabled = instance.getEnum('State', { Default: false, Hover: false, Focus: false, Disabled: true })
// Selection is owned by RadioGroup: a selected radio means RadioGroup value equals this radio's value.

export default {
  example: figma.code`<Radio value="option-value" label="${label}"${disabled ? ' disabled' : ''} />${selected ? ' {/* selected: set RadioGroup value="option-value" */}' : ''}`,
  imports: ['import { Radio } from "@atlas/design-system"'],
  id: 'radio',
  metadata: { nestable: true },
}
