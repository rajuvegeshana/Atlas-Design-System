// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=37-474
// source=src/components/data-display/DataList/DataList.tsx
// component=DataList
import figma from 'figma'

const instance = figma.selectedInstance
const orientation = instance.getEnum('Orientation', { Horizontal: 'horizontal', Vertical: 'vertical' })
const dividers = instance.getBoolean('Dividers')

export default {
  example: figma.code`<DataList items={items} orientation="${orientation}"${dividers ? '' : ' dividers={false}'} />`,
  imports: ['import { DataList } from "@atlas/design-system"'],
  id: 'data-list',
  metadata: { nestable: true },
}
