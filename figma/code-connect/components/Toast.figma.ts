// url=https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx/Atlas-Design-System?node-id=26-50
// source=src/components/feedback/Toast/Toast.tsx
// component=useToast
import figma from 'figma'

const instance = figma.selectedInstance
const title = instance.getString('Title')
const tone = instance.getEnum('Tone', { Info: 'info', Success: 'success', Warning: 'warning', Error: 'error' })
const descriptionNode = instance.getBoolean('Description') ? instance.findText('Description') : undefined
const description = descriptionNode && descriptionNode.type === 'TEXT' ? descriptionNode.textContent : undefined
const actionNode = instance.getBoolean('Action') ? instance.findText('Action') : undefined
const actionLabel = actionNode && actionNode.type === 'TEXT' ? actionNode.textContent : undefined
// Toasts are shown imperatively. Mount <ToastProvider> once at the app root.

export default {
  example: figma.code`const toast = useToast()

toast.show({
  title: '${title}',
  tone: '${tone}',${description ? figma.code`
  description: '${description}',` : ''}${actionLabel ? figma.code`
  action: { label: '${actionLabel}', onClick: handleAction },` : ''}${tone === 'error' ? '\n  duration: null,' : ''}
})`,
  imports: ['import { useToast } from "@atlas/design-system"'],
  id: 'toast',
  metadata: { nestable: false },
}
