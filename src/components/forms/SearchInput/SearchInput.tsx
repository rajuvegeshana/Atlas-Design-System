import { forwardRef, useRef, useState, type InputHTMLAttributes } from 'react';
import { Search, X } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { composeRefs } from '@/utilities/composeRefs';
import type { Size } from '@/utilities/types';
import { MaybeField, useFieldControlProps, type FieldLabelProps } from '../FormField';
import '../TextInput/input-base.css';
import './SearchInput.css';

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'value' | 'defaultValue'>, FieldLabelProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Fired on Enter. Use for server-side search; use onChange for live filtering. */
  onSearch?: (value: string) => void;
  size?: Size;
  /** Accessible name of the clear button. */
  clearLabel?: string;
  fieldClassName?: string;
}

/**
 * Search field: magnifier affordance, clear button, Escape clears, Enter submits.
 * Pass `label` + `hideLabel` in toolbars so it is still named for screen readers.
 */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(props, ref) {
  const { label, helperText, error, hideLabel, showOptional, fieldClassName, ...rest } = props;
  return (
    <MaybeField label={label} helperText={helperText} error={error} hideLabel={hideLabel} showOptional={showOptional} required={props.required} disabled={props.disabled} id={props.id} className={fieldClassName}>
      <SearchControl ref={ref} {...rest} />
    </MaybeField>
  );
});

const SearchControl = forwardRef<HTMLInputElement, Omit<SearchInputProps, keyof FieldLabelProps | 'fieldClassName'>>(function SearchControl(
  { value, defaultValue = '', onChange, onSearch, size = 'medium', clearLabel = 'Clear search', className, id, required, disabled, onKeyDown, placeholder = 'Search', 'aria-describedby': ariaDescribedBy, ...rest },
  ref,
) {
  const field = useFieldControlProps({ id, required, disabled, 'aria-describedby': ariaDescribedBy });
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const inputRef = useRef<HTMLInputElement>(null);
  const update = (v: string) => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };
  return (
    <div role="search" className={cx('atlas-input-shell', `atlas-input-shell--${size}`, 'atlas-search', field.disabled && 'atlas-input-shell--disabled', className)}>
      <span className="atlas-input-shell__icon" aria-hidden="true">
        <Search />
      </span>
      <input
        ref={composeRefs(inputRef, ref)}
        type="search"
        className="atlas-input"
        id={field.id}
        disabled={field.disabled}
        required={field.required}
        aria-describedby={field['aria-describedby']}
        placeholder={placeholder}
        value={current}
        onChange={(e) => update(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key === 'Enter') onSearch?.(current);
          if (e.key === 'Escape' && current) {
            e.preventDefault();
            e.stopPropagation();
            update('');
          }
        }}
        {...rest}
      />
      {current && !field.disabled && (
        <button
          type="button"
          className="atlas-search__clear"
          aria-label={clearLabel}
          onClick={() => {
            update('');
            inputRef.current?.focus();
          }}
        >
          <X aria-hidden="true" />
        </button>
      )}
    </div>
  );
});
