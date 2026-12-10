import { createContext, useContext, useId, type ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { cx } from '@/utilities/cx';
import './FormField.css';

export interface FormFieldContextValue {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

/** Read the surrounding FormField wiring (ids, invalid, required). Returns null outside a field. */
export function useFormField() {
  return useContext(FormFieldContext);
}

export interface FormFieldProps {
  label: ReactNode;
  children: ReactNode;
  /** Persistent guidance shown below the control. */
  helperText?: ReactNode;
  /** Validation message. Its presence sets aria-invalid on the control. */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  /** Hide the label visually while keeping it for assistive tech (e.g. search in a toolbar). */
  hideLabel?: boolean;
  /** Show "(optional)" instead of marking required fields. Pick one convention per form. */
  showOptional?: boolean;
  /** Override the generated id for the control. */
  id?: string;
  className?: string;
}

/**
 * The single source of label / helper / error layout and ARIA wiring for every
 * text-like control. Controls read ids from context, so product teams never
 * hand-wire htmlFor / aria-describedby again.
 */
export function FormField({ label, children, helperText, error, required = false, disabled = false, hideLabel, showOptional, id, className }: FormFieldProps) {
  const generated = useId();
  const controlId = id ?? `field-${generated}`;
  const helperId = helperText ? `${controlId}-helper` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined;

  return (
    <FormFieldContext.Provider value={{ id: controlId, describedBy, invalid: Boolean(error), required, disabled }}>
      <div className={cx('atlas-field', disabled && 'atlas-field--disabled', className)}>
        <label htmlFor={controlId} className={cx('atlas-field__label', hideLabel && 'atlas-visually-hidden')}>
          {label}
          {required && !showOptional && (
            <span className="atlas-field__required" aria-hidden="true">
              {' '}*
            </span>
          )}
          {!required && showOptional && <span className="atlas-field__optional"> (optional)</span>}
        </label>
        {children}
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
      </div>
    </FormFieldContext.Provider>
  );
}

/** Shared props every text-like control accepts so it can render its own FormField. */
export interface FieldLabelProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: ReactNode;
  hideLabel?: boolean;
  showOptional?: boolean;
}

/** Wrap a control in a FormField only when a label is supplied. */
export function MaybeField({ label, helperText, error, hideLabel, showOptional, required, disabled, id, children, className }: FieldLabelProps & { required?: boolean; disabled?: boolean; id?: string; children: ReactNode; className?: string }) {
  if (label === undefined) return <>{children}</>;
  return (
    <FormField label={label} helperText={helperText} error={error} hideLabel={hideLabel} showOptional={showOptional} required={required} disabled={disabled} id={id} className={className}>
      {children}
    </FormField>
  );
}

/** Merge explicit props with FormField context into final ARIA attributes. */
export function useFieldControlProps(props: { id?: string; required?: boolean; disabled?: boolean; invalid?: boolean; 'aria-describedby'?: string }) {
  const field = useFormField();
  const describedBy = [field?.describedBy, props['aria-describedby']].filter(Boolean).join(' ') || undefined;
  const invalid = props.invalid ?? field?.invalid ?? false;
  return {
    id: props.id ?? field?.id,
    required: props.required ?? field?.required,
    disabled: props.disabled ?? field?.disabled,
    'aria-invalid': invalid || undefined,
    'aria-describedby': describedBy,
    invalid,
  };
}
