// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=24-240
// source=src/components/navigation/Tabs/Tabs.tsx
// component=Tabs
import figma from 'figma'

const instance = figma.selectedInstance
const variant = instance.getEnum('Variant', { Line: 'line', Contained: 'contained' })
// Tab labels and the selected tab come from data in code.

export default {
  example: figma.code`<Tabs aria-label="Describe the tabs" variant="${variant}" items={tabs} />`,
  imports: ['import { Tabs } from "@atlas/design-system"'],
  id: 'tabs',
  metadata: { nestable: true },
}
