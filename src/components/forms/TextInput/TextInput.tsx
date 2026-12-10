import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import type { Size } from '@/utilities/types';
import { MaybeField, useFieldControlProps, type FieldLabelProps } from '../FormField';
import './input-base.css';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, FieldLabelProps {
  size?: Size;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Static text after the value, e.g. a unit ("USD", "%"). */
  suffix?: ReactNode;
  /** Force the invalid style without a message (prefer `error`). */
  invalid?: boolean;
  /** Class for the outer field wrapper. */
  fieldClassName?: string;
}

/** Single-line text entry. Pass `label` for a complete accessible field, or nest inside <FormField>. */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(props, ref) {
  const { label, helperText, error, hideLabel, showOptional, fieldClassName, ...inputProps } = props;
  return (
    <MaybeField label={label} helperText={helperText} error={error} hideLabel={hideLabel} showOptional={showOptional} required={props.required} disabled={props.disabled} id={props.id} className={fieldClassName}>
      <TextInputControl ref={ref} {...inputProps} />
    </MaybeField>
  );
});

const TextInputControl = forwardRef<HTMLInputElement, Omit<TextInputProps, keyof FieldLabelProps | 'fieldClassName'>>(function TextInputControl(
  { size = 'medium', leadingIcon, trailingIcon, suffix, invalid, className, type = 'text', id, required, disabled, 'aria-describedby': ariaDescribedBy, ...rest },
  ref,
) {
  const field = useFieldControlProps({ id, required, disabled, invalid, 'aria-describedby': ariaDescribedBy });
  return (
    <div className={cx('atlas-input-shell', `atlas-input-shell--${size}`, field.invalid && 'atlas-input-shell--invalid', field.disabled && 'atlas-input-shell--disabled', className)}>
      {leadingIcon && (
        <span className="atlas-input-shell__icon" aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      <input
        ref={ref}
        type={type}
        className="atlas-input"
        id={field.id}
        required={field.required}
        disabled={field.disabled}
        aria-invalid={field['aria-invalid']}
        aria-describedby={field['aria-describedby']}
        {...rest}
      />
      {suffix && <span className="atlas-input-shell__suffix">{suffix}</span>}
      {trailingIcon && (
        <span className="atlas-input-shell__icon" aria-hidden="true">
          {trailingIcon}
        </span>
      )}
    </div>
  );
});
