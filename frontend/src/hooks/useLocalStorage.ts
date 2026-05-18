import { useState } from 'react';

/**
 * Demonstrates: Generic Custom Hooks, Local Storage Persistence, Lazy State Initialization
 * 
 * This hook acts like `useState` but persists the value to localStorage.
 * It uses a generic type <T> so it can store any serializable data type safely.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  // 💡 INTERVIEW: We pass a function to useState so it only runs on the initial render.
  // Reading from localStorage is synchronous and can be slow, so we don't want to do it on every render.
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}
