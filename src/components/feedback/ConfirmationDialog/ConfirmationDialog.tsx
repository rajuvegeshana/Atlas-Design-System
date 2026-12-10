import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Overlay } from '../Overlay';
import { Button } from '../../actions/Button';
import { TextInput } from '../../forms/TextInput';
import '../Modal/Modal.css';
import './ConfirmationDialog.css';

export interface ConfirmationDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  /** State the consequence plainly: what will be lost and whether it can be undone. */
  description: ReactNode;
  /** Verb + object, never "OK" or "Yes" ("Delete project"). */
  confirmLabel: string;
  cancelLabel?: string;
  /** For high-impact actions: the user must type this exact text to enable the confirm button. */
  confirmationText?: string;
  /** Visual severity. `destructive` uses the destructive button and warning icon. */
  intent?: 'destructive' | 'neutral';
}

/**
 * Confirmation for consequential actions. role="alertdialog", focus starts on
 * Cancel, Enter never confirms implicitly, optional type-to-confirm, and the
 * confirm button shows a loading state while an async onConfirm resolves.
 */
export function ConfirmationDialog({ open, onCancel, onConfirm, title, description, confirmLabel, cancelLabel = 'Cancel', confirmationText, intent = 'destructive' }: ConfirmationDialogProps) {
  const id = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!open) {
      setTyped('');
      setBusy(false);
    }
  }, [open]);
  const locked = confirmationText !== undefined && typed !== confirmationText;

  const confirm = async () => {
    setBusy(true);
    try {
      await onConfirm();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Overlay open={open} onClose={busy ? () => undefined : onCancel} role="alertdialog" labelledBy={`${id}-t`} describedBy={`${id}-d`} closeOnScrimClick={false} initialFocus={cancelRef} panelClassName="atlas-modal atlas-modal--small atlas-confirm">
      <div className="atlas-confirm__content">
        {intent === 'destructive' && (
          <span className="atlas-confirm__icon" aria-hidden="true">
            <AlertTriangle />
          </span>
        )}
        <div className="atlas-confirm__text">
          <h2 id={`${id}-t`} className="atlas-modal__title">
            {title}
          </h2>
          <div id={`${id}-d`} className="atlas-modal__description">
            {description}
          </div>
          {confirmationText !== undefined && (
            <TextInput
              label={
                <>
                  Type <strong>{confirmationText}</strong> to confirm
                </>
              }
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
          )}
        </div>
      </div>
      <footer className="atlas-modal__footer">
        <Button ref={cancelRef} variant="outline" onClick={onCancel} disabled={busy}>
          {cancelLabel}
        </Button>
        <Button variant={intent === 'destructive' ? 'destructive' : 'primary'} onClick={confirm} disabled={locked} loading={busy}>
          {confirmLabel}
        </Button>
      </footer>
    </Overlay>
  );
}
