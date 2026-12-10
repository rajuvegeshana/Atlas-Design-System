import { useEffect, type RefObject } from 'react';
import { getFocusable } from '@/utilities/focusable';

/**
 * Keeps Tab / Shift+Tab inside `ref` while `active`, moves focus in on open
 * and restores focus to the previously focused element on close.
 * Used by Modal, Dialog, ConfirmationDialog and Drawer.
 */
export function useFocusTrap(
  ref: RefObject<HTMLElement>,
  active: boolean,
  initialFocus?: RefObject<HTMLElement>,
) {
  useEffect(() => {
    if (!active || !ref.current) return;
    const container = ref.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const target = initialFocus?.current ?? getFocusable(container)[0] ?? container;
    target.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = getFocusable(container);
      if (items.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    container.addEventListener('keydown', onKeyDown);
    return () => {
      container.removeEventListener('keydown', onKeyDown);
      // Defer: sibling cleanups (e.g. removing `inert` from the page) must run first,
      // because the browser refuses to focus an element inside an inert subtree.
      queueMicrotask(() => {
        if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
      });
    };
  }, [active, ref, initialFocus]);
}
