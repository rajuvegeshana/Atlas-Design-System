import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cx } from '@/utilities/cx';
import type { FeedbackTone } from '@/utilities/types';
import './Toast.css';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: FeedbackTone;
  /** Auto-dismiss after ms. `null` keeps it until dismissed (use for errors). Default 6000. */
  duration?: number | null;
  /** One optional inline action, e.g. Undo. */
  action?: { label: string; onClick: () => void };
}
interface ToastRecord extends ToastOptions {
  id: number;
}
interface ToastContextValue {
  show: (toast: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);
const icons = { success: CheckCircle2, warning: AlertTriangle, error: XCircle, info: Info } as const;

/** Mount once near the app root. Provides `useToast()` and the live region. */
export function ToastProvider({ children, placement = 'bottom-end' }: { children: ReactNode; placement?: 'bottom-end' | 'bottom-center' | 'top-end' }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const nextId = useRef(1);
  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const show = useCallback((toast: ToastOptions) => {
    const id = nextId.current++;
    // Keep at most 3 visible: older ones are dropped first.
    setToasts((t) => [...t.slice(-2), { ...toast, id }]);
    return id;
  }, []);
  const value = useMemo(() => ({ show, dismiss }), [show, dismiss]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <section className={cx('atlas-toast-region', `atlas-toast-region--${placement}`)} aria-label="Notifications" aria-live="polite" aria-relevant="additions">
            {toasts.map((t) => (
              <ToastItem key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
            ))}
          </section>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

/**
 * Brief, non-blocking confirmation of an action. Pauses its timer on hover and
 * focus (WCAG 2.2.1), never steals focus, and errors persist until dismissed.
 */
function ToastItem({ toast, onDismiss }: { toast: ToastRecord; onDismiss: () => void }) {
  const { tone = 'info', duration = tone === 'error' ? null : 6000 } = toast;
  const [paused, setPaused] = useState(false);
  const remaining = useRef(duration ?? 0);
  const started = useRef(Date.now());

  useEffect(() => {
    if (duration === null || paused) return;
    started.current = Date.now();
    const timer = window.setTimeout(onDismiss, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current -= Date.now() - started.current;
    };
  }, [paused, duration, onDismiss]);

  const Icon = icons[tone];
  return (
    <div
      className={cx('atlas-toast', `atlas-toast--${tone}`)}
      role={tone === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Icon className="atlas-toast__icon" aria-hidden="true" />
      <div className="atlas-toast__content">
        <p className="atlas-toast__title">{toast.title}</p>
        {toast.description && <p className="atlas-toast__description">{toast.description}</p>}
      </div>
      {toast.action && (
        <button
          type="button"
          className="atlas-toast__action"
          onClick={() => {
            toast.action!.onClick();
            onDismiss();
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button type="button" className="atlas-toast__close" aria-label="Dismiss notification" onClick={onDismiss}>
        <X aria-hidden="true" />
      </button>
    </div>
  );
}
