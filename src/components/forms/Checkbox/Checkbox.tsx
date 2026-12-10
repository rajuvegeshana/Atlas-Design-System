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
    <div className={cx('nova-check', disabled && 'nova-check--disabled', className)}>
      <span className="nova-check__control">
        <input
          ref={composeRefs(inner, ref)}
          type="checkbox"
          id={inputId}
          className="nova-check__input"
          disabled={disabled}
          aria-describedby={[errId, descId].filter(Boolean).join(' ') || undefined}
          aria-invalid={error ? true : undefined}
          {...rest}
        />
        <span className={cx('nova-check__box', Boolean(error) && 'nova-check__box--invalid')} aria-hidden="true">
          {indeterminate ? <Minus className="nova-check__mark" /> : <Check className="nova-check__mark" />}
        </span>
      </span>
      {(label || description || error) && (
        <span className="nova-check__text">
          {label && (
            <label htmlFor={inputId} className="nova-check__label">
              {label}
            </label>
          )}
          {description && (
            <span id={descId} className="nova-check__description">
              {description}
            </span>
          )}
          {error && (
            <span id={errId} className="nova-check__error">
              {error}
            </span>
          )}
        </span>
      )}
    </div>
  );
});
