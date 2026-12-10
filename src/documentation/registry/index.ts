import { actionDocs } from './actions';
import { formDocs } from './forms';
import { dataDisplayDocs } from './data-display';
import { feedbackDocs } from './feedback';
import { navigationDocs, layoutDocs } from './navigation-layout';
import type { Category, ComponentDoc } from './types';

/**
 * The component registry is the single source of documentation truth. It feeds
 * the playground, the management dashboard inventory, the Figma mapping page,
 * Storybook docs descriptions and the AI-ops audits.
 */
export const registry: ComponentDoc[] = [...actionDocs, ...formDocs, ...dataDisplayDocs, ...feedbackDocs, ...navigationDocs, ...layoutDocs];
export const categories: Category[] = ['Actions', 'Forms', 'Data display', 'Feedback', 'Navigation', 'Layout'];
export const getDoc = (id: string) => registry.find((d) => d.id === id);
export * from './types';
