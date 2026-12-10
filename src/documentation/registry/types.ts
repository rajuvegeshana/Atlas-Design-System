import type { ReactNode } from 'react';

export type Category = 'Actions' | 'Forms' | 'Data display' | 'Feedback' | 'Navigation' | 'Layout';
export type Tier = 'primitive' | 'composite' | 'pattern';
export type LifecycleStatus = 'proposed' | 'experimental' | 'stable' | 'deprecated';

export type ControlValue = string | boolean | number;
export type Control =
  | { name: string; label?: string; type: 'select'; options: string[]; default: string }
  | { name: string; label?: string; type: 'boolean'; default: boolean }
  | { name: string; label?: string; type: 'text'; default: string }
  | { name: string; label?: string; type: 'number'; default: number; min?: number; max?: number };

export type FigmaPropertyType = 'VARIANT' | 'BOOLEAN' | 'TEXT' | 'INSTANCE_SWAP';
export interface FigmaProperty {
  name: string;
  type: FigmaPropertyType;
  values?: string[];
  /** The React prop this Figma property maps to ('—' when it is design-only, e.g. State). */
  reactProp: string;
  note?: string;
}

export interface ComponentDoc {
  id: string;
  name: string;
  category: Category;
  tier: Tier;
  status: LifecycleStatus;
  version: string;
  /** ISO date. DEMONSTRATION DATA. */
  lastUpdated: string;
  owner: string;
  description: string;
  whenToUse: string[];
  whenNotToUse: string[];
  dos: string[];
  donts: string[];
  accessibility: {
    keyboard: Array<{ keys: string; action: string }>;
    notes: string[];
  };
  /** Component token prefixes, e.g. "button." — the inspector lists every match. */
  tokens: string[];
  figma: { componentSet: string; properties: FigmaProperty[]; nested?: string[] };
  composedOf?: string[];
  /** DEMONSTRATION DATA for the management dashboard. */
  meta: {
    docs: 'complete' | 'partial' | 'missing';
    a11y: 'passed' | 'in-review' | 'not-started';
    /** Number of (fictional) product teams consuming the component. */
    adoption: number;
  };
  deprecation?: { replacement: string; removalVersion: string; reason: string };
  playground: {
    controls: Control[];
    render: (props: Record<string, ControlValue>) => ReactNode;
    code: (props: Record<string, ControlValue>) => string;
  };
}

/** Serialise playground props to JSX attributes, omitting defaults for terse snippets. */
export function jsxProps(props: Record<string, ControlValue>, defaults: Record<string, ControlValue>, skip: string[] = []) {
  return Object.entries(props)
    .filter(([k, v]) => !skip.includes(k) && v !== defaults[k] && v !== '')
    .map(([k, v]) => (typeof v === 'boolean' ? (v ? k : `${k}={false}`) : typeof v === 'number' ? `${k}={${v}}` : `${k}="${v}"`))
    .join(' ');
}

export const defaultsOf = (controls: Control[]) => Object.fromEntries(controls.map((c) => [c.name, c.default])) as Record<string, ControlValue>;
