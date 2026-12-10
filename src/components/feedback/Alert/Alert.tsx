import { useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cx } from '@/utilities/cx';
import type { FeedbackTone } from '@/utilities/types';
import { IconButton } from '../../actions/IconButton';
import './Alert.css';

export interface AlertProps {
  tone?: FeedbackTone;
  title?: ReactNode;
  children?: ReactNode;
  /** Inline actions (Buttons/Links) under the message. */
  actions?: ReactNode;
  /** Show a close button. Uncontrolled unless onDismiss hides it. */
  dismissible?: boolean;
  onDismiss?: () => void;
  /**
   * `polite` announces the alert when it appears (form-level success);
   * `assertive` interrupts (errors that block progress); `off` for static page content.
   */
  live?: 'off' | 'polite' | 'assertive';
  /** inline: in-flow message; banner: full-width, square edges, top of page. */
  appearance?: 'inline' | 'banner';
  className?: string;
}

const icons = { success: CheckCircle2, warning: AlertTriangle, error: XCircle, info: Info } as const;
const toneLabel = { success: 'Success', warning: 'Warning', error: 'Error', info: 'Information' } as const;

/** Persistent, contextual message about the state of a page or section. */
export function Alert({ tone = 'info', title, children, actions, dismissible, onDismiss, live = 'off', appearance = 'inline', className }: AlertProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  const Icon = icons[tone];
  const role = live === 'assertive' ? 'alert' : live === 'polite' ? 'status' : undefined;
  return (
    <div role={role} className={cx('atlas-alert', `atlas-alert--${tone}`, `atlas-alert--${appearance}`, className)}>
      <Icon className="atlas-alert__icon" aria-hidden="true" />
      <div className="atlas-alert__content">
        {/* Tone is conveyed in text too, never by colour alone. */}
        <span className="atlas-visually-hidden">{toneLabel[tone]}: </span>
        {title && <p className="atlas-alert__title">{title}</p>}
        {children && <div className="atlas-alert__message">{children}</div>}
        {actions && <div className="atlas-alert__actions">{actions}</div>}
      </div>
      {dismissible && (
        <IconButton
          icon={<X />}
          label="Dismiss"
          size="small"
          variant="ghost"
          className="atlas-alert__close"
          onClick={() => {
            setVisible(false);
            onDismiss?.();
          }}
        />
      )}
    </div>
  );
}
