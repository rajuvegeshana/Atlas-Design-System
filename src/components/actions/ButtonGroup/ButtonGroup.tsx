import { Children, cloneElement, isValidElement, type HTMLAttributes, type ReactElement } from 'react';
import { cx } from '@/utilities/cx';
import type { Orientation, Size } from '@/utilities/types';
import type { ButtonVariant } from '../Button';
import './ButtonGroup.css';

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** `attached` fuses buttons into one control (segmented); `spaced` keeps a gap. */
  appearance?: 'spaced' | 'attached';
  orientation?: Orientation;
  /** Applied to every child Button/IconButton unless the child sets its own. */
  size?: Size;
  /** Applied to every child Button/IconButton unless the child sets its own. */
  variant?: ButtonVariant;
  /** Required so the group is announced meaningfully ("Text alignment"). */
  'aria-label': string;
}

/**
 * Groups related actions. Exposes role="group"; children inherit size and variant
 * so a toolbar stays consistent without repeating props on every button.
 */
export function ButtonGroup({ appearance = 'spaced', orientation = 'horizontal', size, variant, className, children, ...rest }: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cx('atlas-button-group', `atlas-button-group--${appearance}`, `atlas-button-group--${orientation}`, className)}
      {...rest}
    >
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const el = child as ReactElement<{ size?: Size; variant?: ButtonVariant }>;
        return cloneElement(el, {
          size: el.props.size ?? size,
          variant: el.props.variant ?? variant,
        });
      })}
    </div>
  );
}
