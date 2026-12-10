import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '@/utilities/cx';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import './Overlay.css';

export interface OverlayProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  role?: 'dialog' | 'alertdialog';
  labelledBy?: string;
  describedBy?: string;
  /** Where the panel sits: centred (Modal) or docked to an edge (Drawer). */
  placement?: 'center' | 'start' | 'end';
  closeOnEscape?: boolean;
  closeOnScrimClick?: boolean;
  initialFocus?: RefObject<HTMLElement>;
  panelClassName?: string;
}

/**
 * INTERNAL base for every modal surface. Owns the hard accessibility work once:
 * portal, aria-modal, focus trap + restore, Escape, scrim click, scroll lock and
 * making the rest of the page inert. Modal, Dialog, ConfirmationDialog and Drawer
 * are thin compositions on top, so a fix here fixes all four.
 */
export function Overlay({
  open,
  onClose,
  children,
  role = 'dialog',
  labelledBy,
  describedBy,
  placement = 'center',
  closeOnEscape = true,
  closeOnScrimClick = true,
  initialFocus,
  panelClassName,
}: OverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, open, initialFocus);
  useScrollLock(open);

  // Make everything outside the overlay inert so virtual cursors cannot escape.
  useEffect(() => {
    if (!open) return;
    const host = portalRef.current;
    const siblings = Array.from(document.body.children).filter((el) => el !== host && !el.contains(host) && !el.hasAttribute('inert')) as HTMLElement[];
    siblings.forEach((el) => el.setAttribute('inert', ''));
    return () => siblings.forEach((el) => el.removeAttribute('inert'));
  }, [open]);

  if (!open) return null;
  return createPortal(
    <div ref={portalRef} className={cx('atlas-overlay', `atlas-overlay--${placement}`)}>
      <div className="atlas-overlay__scrim" aria-hidden="true" onClick={closeOnScrimClick ? onClose : undefined} />
      <div
        ref={panelRef}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        className={cx('atlas-overlay__panel', panelClassName)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && closeOnEscape) {
            e.stopPropagation();
            onClose();
          }
        }}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
