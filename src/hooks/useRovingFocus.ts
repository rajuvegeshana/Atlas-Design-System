import { useCallback, type KeyboardEvent } from 'react';

interface RovingOptions {
  orientation?: 'horizontal' | 'vertical' | 'both';
  loop?: boolean;
  /** CSS selector for the items inside the container. */
  itemSelector: string;
  /** Called with the newly focused item (e.g. Tabs activates on focus). */
  onFocusItem?: (el: HTMLElement, index: number) => void;
}

/**
 * Arrow-key / Home / End navigation across a set of items (WAI-ARIA roving
 * tabindex pattern). Used by Tabs, DropdownMenu, ButtonGroup toolbars, RadioGroup-like lists.
 */
export function useRovingFocus({ orientation = 'horizontal', loop = true, itemSelector, onFocusItem }: RovingOptions) {
  return useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      const container = event.currentTarget;
      const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector)).filter(
        (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-disabled') !== 'true',
      );
      if (items.length === 0) return;
      const current = items.indexOf(document.activeElement as HTMLElement);
      const next = (i: number) => (loop ? (i + items.length) % items.length : Math.max(0, Math.min(items.length - 1, i)));
      const prevKeys = orientation === 'vertical' ? ['ArrowUp'] : orientation === 'horizontal' ? ['ArrowLeft'] : ['ArrowUp', 'ArrowLeft'];
      const nextKeys = orientation === 'vertical' ? ['ArrowDown'] : orientation === 'horizontal' ? ['ArrowRight'] : ['ArrowDown', 'ArrowRight'];
      let target: number | null = null;
      if (nextKeys.includes(event.key)) target = next(current + 1);
      else if (prevKeys.includes(event.key)) target = next(current - 1);
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = items.length - 1;
      if (target === null) return;
      event.preventDefault();
      items[target].focus();
      onFocusItem?.(items[target], target);
    },
    [orientation, loop, itemSelector, onFocusItem],
  );
}
