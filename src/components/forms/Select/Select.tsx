import { forwardRef, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/utilities/cx';
import type { Size } from '@/utilities/types';
import { MaybeField, useFieldControlProps, type FieldLabelProps } from '../FormField';
import '../TextInput/input-base.css';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'>, FieldLabelProps {
  options: SelectOption[];
  /** Non-selectable first option shown when no value is chosen. */
  placeholder?: string;
  size?: Size;
  invalid?: boolean;
  fieldClassName?: string;
}

/**
 * Single choice from a list. Deliberately built on the native <select>: it gives
 * platform-correct keyboard, screen reader and mobile picker behaviour for free.
 * Use a Combobox (roadmap) when the list needs search or rich option content.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(props, ref) {
  const { label, helperText, error, hideLabel, showOptional, fieldClassName, ...rest } = props;
  return (
    <MaybeField label={label} helperText={helperText} error={error} hideLabel={hideLabel} showOptional={showOptional} required={props.required} disabled={props.disabled} id={props.id} className={fieldClassName}>
      <SelectControl ref={ref} {...rest} />
    </MaybeField>
  );
});

const SelectControl = forwardRef<HTMLSelectElement, Omit<SelectProps, keyof FieldLabelProps | 'fieldClassName'>>(function SelectControl(
  { options, placeholder, size = 'medium', invalid, className, id, required, disabled, value, defaultValue, 'aria-describedby': ariaDescribedBy, ...rest },
  ref,
) {
  const field = useFieldControlProps({ id, required, disabled, invalid, 'aria-describedby': ariaDescribedBy });
  const uncontrolledDefault = value === undefined && defaultValue === undefined && placeholder ? '' : defaultValue;
  return (
    <div className={cx('atlas-input-shell', 'atlas-select-shell', `atlas-input-shell--${size}`, field.invalid && 'atlas-input-shell--invalid', field.disabled && 'atlas-input-shell--disabled', className)}>
      <select
        ref={ref}
        className="atlas-input atlas-select"
        id={field.id}
        required={field.required}
        disabled={field.disabled}
        aria-invalid={field['aria-invalid']}
        aria-describedby={field['aria-describedby']}
        value={value}
        defaultValue={uncontrolledDefault}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="atlas-select__chevron" aria-hidden="true" />
    </div>
  );
});
