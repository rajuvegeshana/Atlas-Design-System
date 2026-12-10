import { useEffect, useState } from 'react';

/** Subscribe to a CSS media query. SSR-safe default of `false`. */
export function useMediaQuery(query: string): boolean {
  const get = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false);
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/** Breakpoints mirror tokens/primitives/dimension.json (breakpoint.md / breakpoint.lg). */
export const breakpoints = { tablet: '(min-width: 768px)', desktop: '(min-width: 1024px)' } as const;

export function useBreakpoint(): 'mobile' | 'tablet' | 'desktop' {
  const tablet = useMediaQuery(breakpoints.tablet);
  const desktop = useMediaQuery(breakpoints.desktop);
  return desktop ? 'desktop' : tablet ? 'tablet' : 'mobile';
}
