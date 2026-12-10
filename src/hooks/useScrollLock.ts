import { useEffect } from 'react';

let locks = 0;
/** Prevent background scroll while an overlay is open. Reference counted for stacked overlays. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    locks += 1;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      locks -= 1;
      if (locks === 0) document.body.style.overflow = overflow;
    };
  }, [active]);
}
