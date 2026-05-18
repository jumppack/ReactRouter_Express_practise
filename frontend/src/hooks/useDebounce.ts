import { useState, useEffect } from 'react';

/**
 * Demonstrates: useEffect cleanup functions, delaying state updates
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set a timeout to update the debounced value after the specified delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // 💡 INTERVIEW: This cleanup function runs right before the NEXT effect execution
    // OR before the component unmounts. If `value` changes quickly, the previous
    // timeout is cleared before it can fire, effectively "debouncing" the update.
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
