import { useEffect, type RefObject } from 'react';

interface DismissOptions {
  enabled: boolean;
  onDismiss: () => void;
  /** Close on Escape. Default true. */
  escape?: boolean;
  /** Close on pointer down outside every ref. Default true. */
  outside?: boolean;
}

/** Shared "light dismiss" behaviour for menus, popovers, tooltips and overlays. */
export function useDismiss(refs: Array<RefObject<HTMLElement>>, { enabled, onDismiss, escape = true, outside = true }: DismissOptions) {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (escape && e.key === 'Escape') {
        e.stopPropagation();
        onDismiss();
      }
    };
    const onPointer = (e: PointerEvent | MouseEvent) => {
      if (!outside) return;
      const target = e.target as Node;
      if (refs.every((r) => !r.current || !r.current.contains(target))) onDismiss();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [enabled, onDismiss, escape, outside, refs]);
}
