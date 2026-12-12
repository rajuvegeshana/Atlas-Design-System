// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=28-117
// source=src/components/data-display/Progress/Progress.tsx
// component=Progress
import figma from 'figma'

const instance = figma.selectedInstance
const label = instance.getString('Label')
const showValue = instance.getBoolean('Show value')
const tone = instance.getEnum('Tone', { Brand: 'brand', Success: 'success', Warning: 'warning', Error: 'error' })
const size = instance.getEnum('Size', { Small: 'small', Medium: 'medium' })
const indeterminate = instance.getEnum('Indeterminate', { False: false, True: true })
// Leaving out value renders the indeterminate bar.

export default {
  example: figma.code`<Progress label="${label}"${indeterminate ? '' : ' value={progress}'} tone="${tone}" size="${size}"${showValue ? ' showValue' : ''} />`,
  imports: ['import { Progress } from "@atlas/design-system"'],
  id: 'progress',
  metadata: { nestable: true },
}
