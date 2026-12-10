import { forwardRef, useState, type TextareaHTMLAttributes } from 'react';
import { cx } from '@/utilities/cx';
import { MaybeField, useFieldControlProps, type FieldLabelProps } from '../FormField';
import '../TextInput/input-base.css';
import './Textarea.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldLabelProps {
  invalid?: boolean;
  /** Show a live "n / max" counter. Requires maxLength. */
  showCount?: boolean;
  resize?: 'none' | 'vertical';
  fieldClassName?: string;
}

/** Multi-line text entry with optional character count. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(props, ref) {
  const { label, helperText, error, hideLabel, showOptional, fieldClassName, ...rest } = props;
  return (
    <MaybeField label={label} helperText={helperText} error={error} hideLabel={hideLabel} showOptional={showOptional} required={props.required} disabled={props.disabled} id={props.id} className={fieldClassName}>
      <TextareaControl ref={ref} {...rest} />
    </MaybeField>
  );
});

const TextareaControl = forwardRef<HTMLTextAreaElement, Omit<TextareaProps, keyof FieldLabelProps | 'fieldClassName'>>(function TextareaControl(
  { invalid, showCount, resize = 'vertical', rows = 4, className, id, required, disabled, maxLength, onChange, value, defaultValue, 'aria-describedby': ariaDescribedBy, ...rest },
  ref,
) {
  const field = useFieldControlProps({ id, required, disabled, invalid, 'aria-describedby': ariaDescribedBy });
  const [length, setLength] = useState(String(value ?? defaultValue ?? '').length);
  const count = value !== undefined ? String(value).length : length;
  const countId = field.id ? `${field.id}-count` : undefined;
  return (
    <div className="nova-textarea-wrap">
      <div className={cx('nova-input-shell', 'nova-textarea-shell', field.invalid && 'nova-input-shell--invalid', field.disabled && 'nova-input-shell--disabled', className)}>
        <textarea
          ref={ref}
          className={cx('nova-input', 'nova-textarea', `nova-textarea--resize-${resize}`)}
          rows={rows}
          id={field.id}
          required={field.required}
          disabled={field.disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          aria-invalid={field['aria-invalid']}
          aria-describedby={[field['aria-describedby'], showCount && maxLength ? countId : undefined].filter(Boolean).join(' ') || undefined}
          onChange={(e) => {
            setLength(e.target.value.length);
            onChange?.(e);
          }}
          {...rest}
        />
      </div>
      {showCount && maxLength !== undefined && (
        <span id={countId} className="nova-textarea__count" aria-live="polite">
          {count} / {maxLength}
        </span>
      )}
    </div>
  );
});
