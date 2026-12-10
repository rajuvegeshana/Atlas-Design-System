import { forwardRef, useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { Check, Minus } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { composeRefs } from '@/utilities/composeRefs';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Visible label. Omit only when an external label references the input via aria-labelledby. */
  label?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** Mixed state for "select all" parents. Announced as "mixed". */
  indeterminate?: boolean;
  /** Validation message rendered under the control. */
  error?: ReactNode;
}

/** Binary choice, or one of many independent choices. Native input for full AT support. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, indeterminate = false, error, className, id, disabled, ...rest },
  ref,
) {
  const generated = useId();
  const inputId = id ?? `checkbox-${generated}`;
  const descId = description ? `${inputId}-desc` : undefined;
  const errId = error ? `${inputId}-err` : undefined;
  const inner = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <div className={cx('atlas-check', disabled && 'atlas-check--disabled', className)}>
      <span className="atlas-check__control">
        <input
          ref={composeRefs(inner, ref)}
          type="checkbox"
          id={inputId}
          className="atlas-check__input"
          disabled={disabled}
          aria-describedby={[errId, descId].filter(Boolean).join(' ') || undefined}
          aria-invalid={error ? true : undefined}
          {...rest}
        />
        <span className={cx('atlas-check__box', Boolean(error) && 'atlas-check__box--invalid')} aria-hidden="true">
          {indeterminate ? <Minus className="atlas-check__mark" /> : <Check className="atlas-check__mark" />}
        </span>
      </span>
      {(label || description || error) && (
        <span className="atlas-check__text">
          {label && (
            <label htmlFor={inputId} className="atlas-check__label">
              {label}
            </label>
          )}
          {description && (
            <span id={descId} className="atlas-check__description">
              {description}
            </span>
          )}
          {error && (
            <span id={errId} className="atlas-check__error">
              {error}
            </span>
          )}
        </span>
      )}
    </div>
  );
});
