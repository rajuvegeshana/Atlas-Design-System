import type { ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import type { Orientation } from '@/utilities/types';
import './Divider.css';

export interface DividerProps {
  orientation?: Orientation;
  /** Optional centred label ("or", "Today"). */
  label?: ReactNode;
  /** Purely visual dividers are hidden from AT; semantic ones are announced as separators. */
  decorative?: boolean;
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

/** Visual separation between groups of content. Prefer whitespace first; use a divider when groups touch. */
export function Divider({ orientation = 'horizontal', label, decorative = true, spacing = 'md', className }: DividerProps) {
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'separator', 'aria-orientation': orientation };
  if (label && orientation === 'horizontal') {
    return (
      <div className={cx('atlas-divider', 'atlas-divider--labelled', `atlas-divider--space-${spacing}`, className)} {...(decorative ? {} : { role: 'separator' })}>
        <span className="atlas-divider__label">{label}</span>
      </div>
    );
  }
  return <div className={cx('atlas-divider', `atlas-divider--${orientation}`, `atlas-divider--space-${spacing}`, className)} {...a11y} />;
}
