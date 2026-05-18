import { useRef, useEffect } from 'react';

/**
 * Demonstrates: useRef for storing mutable data that doesn't trigger a re-render
 */
export function usePrevious<T>(value: T): T | undefined {
  // 💡 INTERVIEW: Refs are mutable objects that persist across renders.
  // Mutating `.current` does NOT cause a re-render.
  const ref = useRef<T>(undefined);

  // This effect runs AFTER every render.
  useEffect(() => {
    ref.current = value;
  }, [value]);

  // Return the previous value (happens before the effect above updates it)
  return ref.current;
}
