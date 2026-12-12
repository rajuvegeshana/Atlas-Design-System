// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=36-632
// source=src/components/data-display/Table/Table.tsx
// component=Table
import figma from 'figma'

const instance = figma.selectedInstance
const density = instance.getEnum('Density', { Default: 'default', Compact: 'compact' })
const state = instance.getEnum('State', { Populated: 'populated', Loading: 'loading', Empty: 'empty' })
const selectable = instance.getBoolean('Selectable')
const empty = state === 'empty' ? instance.findInstance('Empty State', { traverseInstances: true }) : undefined
const emptyState = empty && empty.type === 'INSTANCE' ? empty.executeTemplate().example : undefined

export default {
  example: figma.code`<Table
  caption="Team members"
  columns={columns}
  rows={rows}
  getRowId={(row) => row.id}
  density="${density}"${selectable ? '\n  selectable' : ''}${state === 'loading' ? '\n  loading' : ''}${emptyState ? figma.code`
  emptyState={${emptyState}}` : ''}
/>`,
  imports: ['import { Table } from "@atlas/design-system"'],
  id: 'table',
  metadata: { nestable: true },
}
