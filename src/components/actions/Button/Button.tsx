import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import type { Size } from '@/utilities/types';
import { Spinner } from '../../feedback/Spinner';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'destructive';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Visual emphasis. Use one `primary` per view region. */
  variant?: ButtonVariant;
  /** Control height: small 32px, medium 40px, large 48px. */
  size?: Size;
  /** Visible label. Keep it a short verb phrase ("Save changes"). */
  children: ReactNode;
  /** Icon rendered before the label. Decorative: hidden from assistive tech. */
  leadingIcon?: ReactNode;
  /** Icon rendered after the label. Decorative: hidden from assistive tech. */
  trailingIcon?: ReactNode;
  /** Stretch to the width of the container. */
  fullWidth?: boolean;
  /** Shows a spinner, sets aria-busy and blocks activation while staying focusable. */
  loading?: boolean;
  /** Accessible text announced while loading. */
  loadingLabel?: string;
}

/**
 * The primary action primitive. One component, six variants, three sizes,
 * driven entirely by `button.*` component tokens.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'medium',
    leadingIcon,
    trailingIcon,
    fullWidth = false,
    loading = false,
    loadingLabel = 'Loading',
    disabled,
    type = 'button',
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'atlas-button',
        `atlas-button--${variant}`,
        `atlas-button--${size}`,
        fullWidth && 'atlas-button--full-width',
        loading && 'atlas-button--loading',
        className,
      )}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={(event) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...rest}
    >
      {loading ? (
        <Spinner size={size} className="atlas-button__icon" label={loadingLabel} />
      ) : (
        leadingIcon && (
          <span className="atlas-button__icon" aria-hidden="true">
            {leadingIcon}
          </span>
        )
      )}
      <span className="atlas-button__label">{children}</span>
      {trailingIcon && !loading && (
        <span className="atlas-button__icon" aria-hidden="true">
          {trailingIcon}
        </span>
      )}
    </button>
  );
});
