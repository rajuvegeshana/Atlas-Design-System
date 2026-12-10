import { createContext, forwardRef, useContext, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { cx } from '@/utilities/cx';
import type { Orientation } from '@/utilities/types';
import { useControllableState } from '@/hooks/useControllableState';
import '../Checkbox/Checkbox.css';
import '../FormField/FormField.css';
import './Radio.css';

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  setValue: (v: string) => void;
  disabled?: boolean;
  invalid: boolean;
}
const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'value'> {
  value: string;
  label: ReactNode;
  description?: ReactNode;
}

/** One option in a RadioGroup. Shares Checkbox styles; only the shape differs. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ value, label, description, className, id, disabled, ...rest }, ref) {
  const group = useContext(RadioGroupContext);
  const generated = useId();
  const inputId = id ?? `radio-${generated}`;
  const descId = description ? `${inputId}-desc` : undefined;
  const isDisabled = disabled ?? group?.disabled;
  return (
    <div className={cx('atlas-check', isDisabled && 'atlas-check--disabled', className)}>
      <span className="atlas-check__control">
        <input
          ref={ref}
          type="radio"
          id={inputId}
          className="atlas-check__input"
          value={value}
          name={group?.name}
          checked={group ? group.value === value : undefined}
          onChange={() => group?.setValue(value)}
          disabled={isDisabled}
          aria-describedby={descId}
          {...rest}
        />
        <span className={cx('atlas-check__box', 'atlas-check__box--radio', group?.invalid && 'atlas-check__box--invalid')} aria-hidden="true">
          <span className="atlas-check__dot" />
        </span>
      </span>
      <span className="atlas-check__text">
        <label htmlFor={inputId} className="atlas-check__label">
          {label}
        </label>
        {description && (
          <span id={descId} className="atlas-check__description">
            {description}
          </span>
        )}
      </span>
    </div>
  );
});

export interface RadioGroupProps {
  /** Group label, rendered as the fieldset legend. */
  label: ReactNode;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: Orientation;
  helperText?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}

/**
 * Exactly one choice from a small set (2–6). Uses fieldset/legend so the group
 * label is announced when focus enters; native radios provide arrow-key movement.
 */
export function RadioGroup({ label, name, value, defaultValue, onChange, orientation = 'vertical', helperText, error, required, disabled, children, className }: RadioGroupProps) {
  const generated = useId();
  const [current, setCurrent] = useControllableState<string | undefined>(value, defaultValue, onChange as (v: string | undefined) => void);
  const helperId = helperText ? `rg-${generated}-helper` : undefined;
  const errorId = error ? `rg-${generated}-error` : undefined;
  return (
    <RadioGroupContext.Provider value={{ name: name ?? `rg-${generated}`, value: current, setValue: setCurrent, disabled, invalid: Boolean(error) }}>
      <fieldset
        className={cx('atlas-radio-group', className)}
        aria-describedby={[errorId, helperId].filter(Boolean).join(' ') || undefined}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        disabled={disabled}
      >
        <legend className="atlas-field__label atlas-radio-group__legend">
          {label}
          {required && <span className="atlas-field__required" aria-hidden="true"> *</span>}
        </legend>
        <div className={cx('atlas-radio-group__options', `atlas-radio-group__options--${orientation}`)}>{children}</div>
        {error && (
          <p id={errorId} className="atlas-field__error">
            <AlertCircle aria-hidden="true" className="atlas-field__error-icon" />
            <span>{error}</span>
          </p>
        )}
        {helperText && (
          <p id={helperId} className="atlas-field__helper">
            {helperText}
          </p>
        )}
      </fieldset>
    </RadioGroupContext.Provider>
  );
}
