import { useState, useEffect, useRef } from 'react';

interface FetchState<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
}

/**
 * Demonstrates: Async useEffect, AbortController, State management for requests
 */
export function useFetch<T>(url: string, options?: RequestInit): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    error: null,
    isLoading: true,
  });

  // Keep options stable if consumer doesn't memoize them
  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    let cancelRequest = false;
    // 💡 INTERVIEW: AbortController allows us to cancel the fetch request 
    // if the component unmounts or the URL changes before the request completes.
    const abortController = new AbortController();

    const fetchData = async () => {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      try {
        const response = await fetch(url, {
          ...optionsRef.current,
          signal: abortController.signal
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Prevent setting state on unmounted components
        if (!cancelRequest) {
          setState({ data, error: null, isLoading: false });
        }
      } catch (error) {
        if (!cancelRequest) {
          if (error instanceof Error && error.name === 'AbortError') {
            // Ignore abort errors
            return;
          }
          setState({ data: null, error: error as Error, isLoading: false });
        }
      }
    };

    fetchData();

    return () => {
      cancelRequest = true;
      abortController.abort();
    };
  }, [url]);

  return state;
}
