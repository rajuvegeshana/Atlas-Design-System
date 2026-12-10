import { Home, Palette, Coins, Component, Puzzle, Figma, Accessibility, Scale, Gauge, Sparkles, Code2 } from 'lucide-react';
import type { SidebarNavSection } from '@/components';
import { registry, categories } from '@/documentation/registry';

export const foundationPages = [
  { id: 'colors', label: 'Color' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'layout', label: 'Grid & layout' },
  { id: 'radius', label: 'Radius' },
  { id: 'elevation', label: 'Elevation' },
  { id: 'iconography', label: 'Iconography' },
  { id: 'motion', label: 'Motion' },
  { id: 'breakpoints', label: 'Breakpoints' },
  { id: 'focus', label: 'Focus & states' },
];

export const governancePages = [
  { id: 'contribution', label: 'Contribution' },
  { id: 'versioning', label: 'Versioning' },
  { id: 'lifecycle', label: 'Lifecycle & deprecation' },
  { id: 'naming', label: 'Naming standards' },
  { id: 'review', label: 'Review checklist' },
  { id: 'release', label: 'Release process' },
  { id: 'changelog', label: 'Changelog' },
  { id: 'migration', label: 'Migration guide' },
  { id: 'ownership', label: 'Ownership' },
];

/** Sidebar sections; item ids are routes so `activeId` can be derived from the hash. */
export const sections: SidebarNavSection[] = [
  {
    id: 'start',
    items: [
      { id: '/', label: 'Overview', icon: <Home /> },
      { id: '/getting-started', label: 'Getting started', icon: <Code2 /> },
    ],
  },
  {
    id: 'system',
    title: 'System',
    items: [
      { id: 'foundations', label: 'Foundations', icon: <Palette />, children: foundationPages.map((p) => ({ id: `/foundations/${p.id}`, label: p.label })) },
      { id: '/tokens', label: 'Design tokens', icon: <Coins /> },
      {
        id: 'components',
        label: 'Components',
        icon: <Component />,
        children: [{ id: '/components', label: 'All components' }, ...categories.flatMap((c) => registry.filter((d) => d.category === c).map((d) => ({ id: `/components/${d.id}`, label: d.name })))],
      },
      { id: '/patterns', label: 'Patterns', icon: <Puzzle /> },
    ],
  },
  {
    id: 'practice',
    title: 'Practice',
    items: [
      { id: '/figma', label: 'Figma mapping', icon: <Figma /> },
      { id: '/accessibility', label: 'Accessibility', icon: <Accessibility /> },
      { id: 'governance', label: 'Governance', icon: <Scale />, children: governancePages.map((p) => ({ id: `/governance/${p.id}`, label: p.label })) },
      { id: '/dashboard', label: 'System dashboard', icon: <Gauge /> },
      { id: '/ai-ops', label: 'AI-assisted ops', icon: <Sparkles /> },
    ],
  },
];
