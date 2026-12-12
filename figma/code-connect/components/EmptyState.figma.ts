// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=35-195
// source=src/components/data-display/EmptyState/EmptyState.tsx
// component=EmptyState
import figma from 'figma'

const instance = figma.selectedInstance
const kind = instance.getEnum('Kind', { 'First use': 'first-use', 'No results': 'no-results', Error: 'error' })
const size = instance.getEnum('Size', { Default: 'default', Compact: 'compact' })
const title = instance.findText('Title')
const description = instance.findText('Description')
const iconNode = instance.findInstance('Icon')
const icon = iconNode && iconNode.type === 'INSTANCE' ? iconNode.executeTemplate().example : undefined
const actionNode = instance.getBoolean('Action') ? instance.findInstance('Action') : undefined
const action = actionNode && actionNode.type === 'INSTANCE' ? actionNode.executeTemplate().example : undefined

export default {
  example: figma.code`<EmptyState
  kind="${kind}"
  size="${size}"${icon ? figma.code`
  icon={${icon}}` : ''}
  title="${title.type === 'TEXT' ? title.textContent : ''}"${description.type === 'TEXT' ? figma.code`
  description="${description.textContent}"` : ''}${action ? figma.code`
  action={${action}}` : ''}
/>`,
  imports: ['import { EmptyState } from "@atlas/design-system"'],
  id: 'empty-state',
  metadata: { nestable: true },
}
