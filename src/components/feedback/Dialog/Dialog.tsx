import { useRef, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cx } from '@/utilities/cx';
import type { FeedbackTone } from '@/utilities/types';
import { Modal } from '../Modal';
import { Button, type ButtonVariant } from '../../actions/Button';
import './Dialog.css';

export interface DialogAction {
  label: string;
  onClick: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
}

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** One or two sentences. If you need more, use Modal. */
  description: ReactNode;
  primaryAction: DialogAction;
  /** Defaults to a "Cancel" button that calls onClose. */
  secondaryAction?: DialogAction | null;
  tone?: FeedbackTone | 'neutral';
  children?: ReactNode;
}

const toneIcon = { success: CheckCircle2, warning: AlertTriangle, error: XCircle, info: Info } as const;

/**
 * Structured decision prompt: title, short description, one primary and one
 * secondary action. Composes Modal so it inherits all overlay behaviour.
 * Initial focus goes to the secondary (safe) action.
 */
export function Dialog({ open, onClose, title, description, primaryAction, secondaryAction, tone = 'neutral', children }: DialogProps) {
  const safeRef = useRef<HTMLButtonElement>(null);
  const Icon = tone !== 'neutral' ? toneIcon[tone] : null;
  const secondary = secondaryAction === undefined ? { label: 'Cancel', onClick: onClose } : secondaryAction;
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="small"
      hideCloseButton
      initialFocus={secondary ? safeRef : undefined}
      title={
        <span className={cx('atlas-dialog__title', `atlas-dialog__title--${tone}`)}>
          {Icon && <Icon aria-hidden="true" className="atlas-dialog__icon" />}
          {title}
        </span>
      }
      description={description}
      footer={
        <>
          {secondary && (
            <Button ref={safeRef} variant={secondary.variant ?? 'outline'} onClick={secondary.onClick} disabled={secondary.disabled}>
              {secondary.label}
            </Button>
          )}
          <Button variant={primaryAction.variant ?? 'primary'} onClick={primaryAction.onClick} loading={primaryAction.loading} disabled={primaryAction.disabled}>
            {primaryAction.label}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  );
}
