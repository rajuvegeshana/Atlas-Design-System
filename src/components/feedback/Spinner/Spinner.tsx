import { cx } from '@/utilities/cx';
import type { Size } from '@/utilities/types';
import './Spinner.css';

export interface SpinnerProps {
  size?: Size;
  /** Announced to screen readers. Pass `null` when a parent already announces state. */
  label?: string | null;
  className?: string;
}

/** Indeterminate loading indicator. Internal primitive used by Button, Table, etc. */
export function Spinner({ size = 'medium', label = 'Loading', className }: SpinnerProps) {
  return (
    <span className={cx('atlas-spinner', `atlas-spinner--${size}`, className)} role={label ? 'status' : undefined}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {label && <span className="atlas-visually-hidden">{label}</span>}
    </span>
  );
}
