import { useId, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { Overlay } from '../Overlay';
import { IconButton } from '../../actions/IconButton';
import './Drawer.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Edge the drawer slides from (logical: respects RTL). */
  side?: 'start' | 'end';
  size?: 'small' | 'medium' | 'large';
}

/**
 * Edge-docked modal panel for secondary tasks that need context of the page
 * (record details, filters, mobile navigation). Full width on mobile.
 */
export function Drawer({ open, onClose, title, description, children, footer, side = 'end', size = 'small' }: DrawerProps) {
  const id = useId();
  return (
    <Overlay open={open} onClose={onClose} placement={side} labelledBy={`${id}-t`} describedBy={description ? `${id}-d` : undefined} panelClassName={cx('atlas-drawer', `atlas-drawer--${size}`)}>
      <header className="atlas-drawer__header">
        <div className="atlas-drawer__titles">
          <h2 id={`${id}-t`} className="atlas-drawer__title">
            {title}
          </h2>
          {description && (
            <p id={`${id}-d`} className="atlas-drawer__description">
              {description}
            </p>
          )}
        </div>
        <IconButton icon={<X />} label="Close" size="small" onClick={onClose} />
      </header>
      <div className="atlas-drawer__body">{children}</div>
      {footer && <footer className="atlas-drawer__footer">{footer}</footer>}
    </Overlay>
  );
}
