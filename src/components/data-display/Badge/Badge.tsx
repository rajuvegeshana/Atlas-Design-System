import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import type { Tone } from '@/utilities/types';
import './Badge.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
  /** subtle: tinted (default); solid: high emphasis for counts/critical status; outline: lowest emphasis. */
  variant?: 'subtle' | 'solid' | 'outline';
  size?: 'small' | 'medium';
  /** Leading status dot. Colour is never the only signal: the text carries meaning. */
  dot?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

/** Short status or metadata label. Not interactive; use a Button or Tag for actions. */
export function Badge({ tone = 'neutral', variant = 'subtle', size = 'medium', dot, icon, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx('nova-badge', `nova-badge--${tone}`, `nova-badge--${variant}`, `nova-badge--${size}`, className)} {...rest}>
      {dot && <span className="nova-badge__dot" aria-hidden="true" />}
      {icon && (
        <span className="nova-badge__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  );
}
