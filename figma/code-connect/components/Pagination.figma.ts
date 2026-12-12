// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=25-145
// source=src/components/navigation/Pagination/Pagination.tsx
// component=Pagination
import figma from 'figma'

const instance = figma.selectedInstance
const summary = instance.getBoolean('Summary')
// Breakpoint is handled by CSS in code, so it is not mapped.

export default {
  example: figma.code`<Pagination totalPages={totalPages} page={page} onChange={setPage}${summary ? ' totalItems={totalItems} pageSize={pageSize}' : ''} />`,
  imports: ['import { Pagination } from "@atlas/design-system"'],
  id: 'pagination',
  metadata: { nestable: true },
}
