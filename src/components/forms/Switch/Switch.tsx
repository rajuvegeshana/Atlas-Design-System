import { forwardRef, useId, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import { useControllableState } from '@/hooks/useControllableState';
import './Switch.css';

export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value'> {
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Place the label before the track (settings lists) or after it (inline forms). */
  labelPosition?: 'start' | 'end';
}

/**
 * Immediate on/off setting. Takes effect without a Save button; if the change
 * needs confirmation, use a Checkbox inside a form instead.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { label, description, checked, defaultChecked = false, onChange, labelPosition = 'end', disabled, className, id, ...rest },
  ref,
) {
  const generated = useId();
  const switchId = id ?? `switch-${generated}`;
  const labelId = `${switchId}-label`;
  const descId = description ? `${switchId}-desc` : undefined;
  const [on, setOn] = useControllableState(checked, defaultChecked, onChange);
  return (
    <div className={cx('nova-switch', `nova-switch--label-${labelPosition}`, disabled && 'nova-switch--disabled', className)}>
      <button
        ref={ref}
        type="button"
        role="switch"
        id={switchId}
        aria-checked={on}
        aria-labelledby={labelId}
        aria-describedby={descId}
        disabled={disabled}
        className="nova-switch__track"
        onClick={() => setOn(!on)}
        {...rest}
      >
        <span className="nova-switch__thumb" aria-hidden="true" />
      </button>
      <span className="nova-switch__text">
        {/* Clicking the label toggles, matching native checkbox behaviour. */}
        <label id={labelId} htmlFor={switchId} className="nova-switch__label">
          {label}
        </label>
        {description && (
          <span id={descId} className="nova-switch__description">
            {description}
          </span>
        )}
      </span>
    </div>
  );
});
