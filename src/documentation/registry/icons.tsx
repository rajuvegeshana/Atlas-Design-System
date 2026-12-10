import { ArrowRight, Download, Plus, Save, Send, Settings, Trash2, Search, Bell, Filter, type LucideIcon } from 'lucide-react';

/** Icon picker used by playground "instance swap" controls — mirrors the Figma instance-swap property. */
export const iconMap: Record<string, LucideIcon> = { Plus, Save, Download, Send, ArrowRight, Settings, Trash2, Search, Bell, Filter };
export const iconOptions = ['none', ...Object.keys(iconMap)];
export function iconFrom(name: unknown) {
  const Icon = typeof name === 'string' ? iconMap[name] : undefined;
  return Icon ? <Icon /> : undefined;
}
