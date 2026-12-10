import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cx } from '@/utilities/cx';
import type { Size } from '@/utilities/types';
import { Button, type ButtonVariant } from '../Button';
import { IconButton } from '../IconButton';
import { DropdownMenu, type MenuEntry } from '../../navigation/DropdownMenu';
import './SplitButton.css';

export interface SplitButtonProps {
  /** Label of the default action. */
  children: ReactNode;
  onClick: () => void;
  /** Alternative actions shown in the menu. */
  items: MenuEntry[];
  /** Accessible name of the menu toggle. */
  menuLabel?: string;
  variant?: Extract<ButtonVariant, 'primary' | 'secondary' | 'outline' | 'tertiary'>;
  size?: Size;
  leadingIcon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

/**
 * A default action plus related alternatives. Pure composition:
 * Button + IconButton + DropdownMenu, no new styling primitives.
 */
export function SplitButton({
  children,
  onClick,
  items,
  menuLabel = 'More options',
  variant = 'primary',
  size = 'medium',
  leadingIcon,
  disabled,
  loading,
  className,
}: SplitButtonProps) {
  return (
    <div role="group" className={cx('atlas-split-button', className)}>
      <Button variant={variant} size={size} leadingIcon={leadingIcon} onClick={onClick} disabled={disabled} loading={loading} className="atlas-split-button__main">
        {children}
      </Button>
      <DropdownMenu
        align="end"
        items={items}
        trigger={<IconButton icon={<ChevronDown />} label={menuLabel} variant={variant} size={size} disabled={disabled || loading} className="atlas-split-button__toggle" />}
      />
    </div>
  );
}
