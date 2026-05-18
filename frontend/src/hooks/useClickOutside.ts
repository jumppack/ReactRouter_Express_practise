import { useEffect, type RefObject } from 'react';

/**
 * Demonstrates: Event propagation, refs attached to DOM elements
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T>,
  handler: (event: MouseEvent | TouchEvent) => void
): void {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      // 💡 INTERVIEW: We check if the click target is inside the referenced element.
      // If it is, or if the element doesn't exist, we do nothing.
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      
      // If the click is outside, call the handler
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]); // Note: handler must be wrapped in useCallback by the consumer, or this effect runs too often
}
