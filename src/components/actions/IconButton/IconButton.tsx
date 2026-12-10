import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import type { Size } from '@/utilities/types';
import type { ButtonVariant } from '../Button';
import '../Button/Button.css';
import './IconButton.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  /** The icon. Rendered decoratively. */
  icon: ReactNode;
  /**
   * Required accessible name. There is no visible text, so TypeScript forces
   * every consumer to describe the action ("Close dialog", "Edit row").
   */
  label: string;
  variant?: ButtonVariant;
  size?: Size;
  /** Toggle buttons: exposes aria-pressed. */
  pressed?: boolean;
}

/**
 * Square, icon-only action. Composes the Button styles (same variants, sizes and
 * tokens) rather than duplicating them, so a token change reaches both.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'ghost', size = 'medium', pressed, type = 'button', className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      aria-pressed={pressed}
      className={cx('atlas-button', `atlas-button--${variant}`, `atlas-button--${size}`, 'atlas-icon-button', pressed && 'atlas-icon-button--pressed', className)}
      {...rest}
    >
      <span className="atlas-button__icon" aria-hidden="true">
        {icon}
      </span>
    </button>
  );
});
