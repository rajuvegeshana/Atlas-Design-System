import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '@/utilities/cx';
import './Grid.css';

type Cols = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 12;

export interface GridProps extends HTMLAttributes<HTMLElement> {
  /**
   * Columns per breakpoint (mobile-first). A number applies everywhere.
   * `{ mobile: 1, tablet: 2, desktop: 4 }` reflows cards without media queries in product code.
   */
  columns?: Cols | { mobile?: Cols; tablet?: Cols; desktop?: Cols };
  /** Auto-fit as many columns as fit at this minimum width (CSS length). Overrides `columns`. */
  minItemWidth?: string;
  /** `layout` uses the responsive gutter token; others use stack spacing. */
  gap?: 'layout' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'ul' | 'section';
}

/** Two-dimensional responsive grid aligned to the 4/8/12-column layout system. */
export function Grid({ columns = { mobile: 1, tablet: 2, desktop: 3 }, minItemWidth, gap = 'layout', as = 'div', className, style, ...rest }: GridProps) {
  const Tag = as as 'div';
  const c = typeof columns === 'number' ? { mobile: columns, tablet: columns, desktop: columns } : columns;
  const mobile = c.mobile ?? 1;
  const tablet = c.tablet ?? mobile;
  const desktop = c.desktop ?? tablet;
  const vars = { '--_cols-m': mobile, '--_cols-t': tablet, '--_cols-d': desktop, ...(minItemWidth ? { '--_min': minItemWidth } : null), ...style } as CSSProperties;
  return <Tag className={cx('atlas-grid', `atlas-grid--gap-${gap}`, minItemWidth && 'atlas-grid--auto', className)} style={vars} {...rest} />;
}

export interface GridItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Column span per breakpoint. */
  span?: number | { mobile?: number; tablet?: number; desktop?: number };
}

export function GridItem({ span = 1, className, style, ...rest }: GridItemProps) {
  const s = typeof span === 'number' ? { mobile: span, tablet: span, desktop: span } : span;
  const vars = { '--_span-m': s.mobile ?? 1, '--_span-t': s.tablet ?? s.mobile ?? 1, '--_span-d': s.desktop ?? s.tablet ?? s.mobile ?? 1, ...style } as CSSProperties;
  return <div className={cx('atlas-grid__item', className)} style={vars} {...rest} />;
}
