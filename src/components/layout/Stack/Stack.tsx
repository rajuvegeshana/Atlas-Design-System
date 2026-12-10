import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '@/utilities/cx';
import type { Space } from '@/utilities/types';
import './Stack.css';

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** vertical (default) uses space.stack.* tokens; horizontal uses space.inline.* tokens. */
  direction?: 'vertical' | 'horizontal';
  gap?: Space;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
  /** Switch a horizontal stack to vertical below the tablet breakpoint. */
  collapseBelow?: 'tablet';
  as?: 'div' | 'ul' | 'ol' | 'section' | 'form' | 'fieldset';
}

const tokenFor = (direction: 'vertical' | 'horizontal', gap: Space) => {
  if (gap === 'none') return '0';
  const group = direction === 'vertical' ? 'stack' : 'inline';
  // inline scale has no 2xl; fall back to xl
  const step = group === 'inline' && gap === '2xl' ? 'xl' : gap;
  return `var(--atlas-space-${group}-${step})`;
};

/** One-dimensional layout with token-based gaps. Replaces ad-hoc margins between siblings. */
export function Stack({ direction = 'vertical', gap = 'md', align, justify, wrap, collapseBelow, as = 'div', className, style, ...rest }: StackProps) {
  const Tag = as as 'div';
  return (
    <Tag
      className={cx(
        'atlas-stack',
        `atlas-stack--${direction}`,
        align && `atlas-stack--align-${align}`,
        justify && `atlas-stack--justify-${justify}`,
        wrap && 'atlas-stack--wrap',
        collapseBelow && 'atlas-stack--collapse-tablet',
        className,
      )}
      style={{ '--_gap': tokenFor(direction, gap), ...style } as CSSProperties}
      {...rest}
    />
  );
}
