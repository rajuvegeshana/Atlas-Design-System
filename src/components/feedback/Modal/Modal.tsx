import { useId, type ReactNode, type RefObject } from 'react';
import { X } from 'lucide-react';
import { cx } from '@/utilities/cx';
import { Overlay } from '../Overlay';
import { IconButton } from '../../actions/IconButton';
import './Modal.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Heading text; becomes the dialog's accessible name. */
  title: ReactNode;
  /** Optional supporting text under the title; becomes the accessible description. */
  description?: ReactNode;
  children?: ReactNode;
  /** Footer slot, typically a right-aligned ButtonGroup. */
  footer?: ReactNode;
  size?: 'small' | 'medium' | 'large';
  /** Hide the X button (only when the footer offers an explicit way out). */
  hideCloseButton?: boolean;
  closeOnScrimClick?: boolean;
  initialFocus?: RefObject<HTMLElement>;
}

/**
 * General-purpose modal container for free-form content (forms, previews).
 * For short decisions use Dialog; for destructive confirmation use ConfirmationDialog.
 */
export function Modal({ open, onClose, title, description, children, footer, size = 'medium', hideCloseButton, closeOnScrimClick = true, initialFocus }: ModalProps) {
  const id = useId();
  return (
    <Overlay
      open={open}
      onClose={onClose}
      labelledBy={`${id}-title`}
      describedBy={description ? `${id}-desc` : undefined}
      closeOnScrimClick={closeOnScrimClick}
      initialFocus={initialFocus}
      panelClassName={cx('atlas-modal', `atlas-modal--${size}`)}
    >
      <header className="atlas-modal__header">
        <div className="atlas-modal__titles">
          <h2 id={`${id}-title`} className="atlas-modal__title">
            {title}
          </h2>
          {description && (
            <p id={`${id}-desc`} className="atlas-modal__description">
              {description}
            </p>
          )}
        </div>
        {!hideCloseButton && <IconButton icon={<X />} label="Close" size="small" variant="ghost" onClick={onClose} className="atlas-modal__close" />}
      </header>
      {children && <div className="atlas-modal__body">{children}</div>}
      {footer && <footer className="atlas-modal__footer">{footer}</footer>}
    </Overlay>
  );
}
