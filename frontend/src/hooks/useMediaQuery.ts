import { useState, useEffect } from 'react';

/**
 * Demonstrates: window APIs, Event Listeners in useEffect
 */
export function useMediaQuery(query: string): boolean {
  // Initial check (note: this might be problematic in SSR, but fine for our SPA)
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQueryList = window.matchMedia(query);
    
    // Update local state if the window resizes and crosses the breakpoint
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Modern API for adding listeners to media queries
    mediaQueryList.addEventListener('change', listener);

    // Cleanup listener on unmount
    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [query]);

  return matches;
}
