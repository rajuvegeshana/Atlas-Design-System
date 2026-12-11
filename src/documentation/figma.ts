/**
 * Figma library location and what actually exists in it.
 * The file was generated through the Figma MCP integration (Plugin API), not hand-drawn.
 * Keep FIGMA_BUILT in sync with the file: anything not listed is a specification only.
 */
export const FIGMA_FILE_URL: string | null = 'https://www.figma.com/design/RR7r255bl5t6nOFxNX3tBx';

/** Component sets that exist in the Figma file, keyed by registry `figma.componentSet`, with their variant count. */
export const FIGMA_BUILT: Record<string, number> = {
  Button: 90,
  'Text Input': 15,
  Checkbox: 12,
  Radio: 8,
  Switch: 6,
  Badge: 36,
  Avatar: 10,
  Alert: 8,
  Card: 6,
  'Icon Button': 72,
  Link: 6,
  Select: 15,
  Textarea: 15,
  'Search Input': 15,
  Tabs: 18,
  Breadcrumb: 8,
  Pagination: 12,
  Toast: 4,
  Tooltip: 4,
  Progress: 16,
  Skeleton: 5,
  Divider: 3,
  'Split Button': 12,
  'Button Group': 12,
  'Date Input': 15,
  'Form Field': 2,
  Modal: 3,
  Dialog: 5,
  'Confirmation Dialog': 4,
  Drawer: 6,
  Notification: 2,
  'Empty State': 6,
  Table: 6,
  'Data List': 2,
  'Sidebar Navigation': 2,
  Menu: 1,
  'Navigation Menu': 3,
  'Layout / Container': 4,
  'Stack (reference)': 10,
  'Layout grids (styles)': 3,
  'Section header': 1,
  Panel: 4,
};

/** Variable collections in the Figma file, with the variable count written by the generator. */
export const FIGMA_COLLECTIONS = [
  { name: 'Primitives', modes: ['Value'], count: 165, note: 'All scopes removed, so primitives never appear in property pickers' },
  { name: 'Semantic', modes: ['Light', 'Dark'], count: 70, note: 'Colour roles; every value aliases a primitive' },
  { name: 'Layout', modes: ['Mobile', 'Tablet', 'Desktop'], count: 102, note: 'Spacing, radius, control sizes, typography roles, responsive layout' },
  { name: 'Component', modes: ['Value'], count: 156, note: 'Component tokens aliasing Semantic and Layout variables' },
] as const;

export const FIGMA_STYLES = { text: 12, effect: 8, grid: 3, icons: 64 } as const;
