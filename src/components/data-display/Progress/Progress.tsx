import { useId, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './Progress.css';

export interface ProgressProps {
  /** 0–max. Omit for an indeterminate bar. */
  value?: number;
  max?: number;
  /** Visible label; also the accessible name. */
  label: ReactNode;
  hideLabel?: boolean;
  /** Show "42%" next to the label. */
  showValue?: boolean;
  tone?: 'brand' | 'success' | 'warning' | 'error';
  size?: 'small' | 'medium';
  /** Human-readable value, e.g. "3 of 8 steps". Announced instead of the percentage. */
  valueText?: string;
  helperText?: ReactNode;
}

/** Linear progress for determinate or indeterminate operations (uploads, quotas, steps). */
export function Progress({ value, max = 100, label, hideLabel, showValue, tone = 'brand', size = 'medium', valueText, helperText }: ProgressProps) {
  const id = useId();
  const determinate = typeof value === 'number';
  const pct = determinate ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className={cx('nova-progress', `nova-progress--${tone}`, `nova-progress--${size}`)}>
      <div className={cx('nova-progress__header', hideLabel && 'nova-visually-hidden')}>
        <span id={`${id}-label`} className="nova-progress__label">
          {label}
        </span>
        {showValue && determinate && <span className="nova-progress__value">{valueText ?? `${Math.round(pct)}%`}</span>}
      </div>
      <div
        role="progressbar"
        aria-labelledby={`${id}-label`}
        aria-valuemin={determinate ? 0 : undefined}
        aria-valuemax={determinate ? max : undefined}
        aria-valuenow={determinate ? value : undefined}
        aria-valuetext={determinate ? valueText : undefined}
        aria-describedby={helperText ? `${id}-helper` : undefined}
        className="nova-progress__track"
      >
        <div className={cx('nova-progress__fill', !determinate && 'nova-progress__fill--indeterminate')} style={determinate ? { width: `${pct}%` } : undefined} />
      </div>
      {helperText && (
        <p id={`${id}-helper`} className="nova-progress__helper">
          {helperText}
        </p>
      )}
    </div>
  );
}
