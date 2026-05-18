import { useEffect, useState, useRef } from 'react';

export interface SSEMessage {
  id: string;
  type: string;
  data: unknown;
}

/**
 * Demonstrates: EventSource API connection and cleanup
 */
export function useSSE<T = unknown>(url: string) {
  const [latestEvent, setLatestEvent] = useState<T | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);

  useEffect(() => {
    const eventSource = new EventSource(url);
    eventSourceRef.current = eventSource;

    eventSource.onopen = () => setIsConnected(true);

    eventSource.onmessage = (event) => {
      try {
        const parsedData = JSON.parse(event.data);
        setLatestEvent(parsedData);
      } catch (e) {
        setLatestEvent(event.data);
      }
    };

    eventSource.onerror = (error) => {
      console.error('SSE Error:', error);
      // EventSource tries to reconnect automatically, but we mark as disconnected
      if (eventSource.readyState === EventSource.CLOSED) {
        setIsConnected(false);
      }
    };

    return () => {
      eventSource.close();
      setIsConnected(false);
    };
  }, [url]);

  return { latestEvent, isConnected };
}
