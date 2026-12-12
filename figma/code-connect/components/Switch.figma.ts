// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=8-108
// source=src/components/forms/Switch/Switch.tsx
// component=Switch
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const checked = instance.getEnum('Checked', { Off: false, On: true })
const disabled = instance.getEnum('State', { Default: false, Focus: false, Disabled: true })

export default {
  example: figma.code`<Switch label="${label}"${checked ? ' defaultChecked' : ''}${disabled ? ' disabled' : ''} />`,
  imports: ['import { Switch } from "@atlas/design-system"'],
  id: 'switch',
  metadata: { nestable: true },
}
