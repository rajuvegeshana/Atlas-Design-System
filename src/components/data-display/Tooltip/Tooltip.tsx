import { cloneElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '@/utilities/cx';
import './Tooltip.css';

export interface TooltipProps {
  /** Short, supplementary text. Never put essential information or interactive content here. */
  content: ReactNode;
  /** A single focusable element (Button, IconButton, Link). */
  children: ReactElement;
  placement?: 'top' | 'bottom' | 'start' | 'end';
  /** Hover delay before showing, in ms. Focus shows immediately. */
  delay?: number;
}

/**
 * Supplementary label on hover and keyboard focus. Meets WCAG 1.4.13:
 * dismissible (Escape), hoverable (pointer can move onto it) and persistent.
 * Wired with aria-describedby so the trigger keeps its own accessible name.
 */
export function Tooltip({ content, children, placement = 'top', delay = 400 }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const timer = useRef<number>();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const show = (immediate = false) => {
    window.clearTimeout(timer.current);
    if (immediate) setOpen(true);
    else timer.current = window.setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
  };
  const childProps = children.props as { 'aria-describedby'?: string };

  return (
    <span className="atlas-tooltip-anchor" onMouseEnter={() => show()} onMouseLeave={hide} onFocus={() => show(true)} onBlur={hide}>
      {cloneElement(children, {
        'aria-describedby': [childProps['aria-describedby'], open ? id : undefined].filter(Boolean).join(' ') || undefined,
      } as Record<string, unknown>)}
      <span role="tooltip" id={id} className={cx('atlas-tooltip', `atlas-tooltip--${placement}`, open && 'atlas-tooltip--open')} hidden={!open}>
        {content}
      </span>
    </span>
  );
}
