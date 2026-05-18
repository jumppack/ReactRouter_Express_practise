import React, { useMemo } from 'react';
import { useFetch } from '../hooks/useFetch';
import { useSSE } from '../hooks/useSSE';
import styles from './DashboardPage.module.css';

interface StatItem {
  id: string;
  name: string;
  status: string;
}

interface ActivityEvent {
  id: number;
  message: string;
  time?: string;
}

/**
 * Demonstrates: useEffect (via useFetch), useMemo for calculations, SSE
 */
export default function DashboardPage() {
  // Fetch initial data
  const { data: projects, isLoading: projectsLoading } = useFetch<StatItem[]>('http://localhost:5001/api/projects');
  
  // Connect to SSE stream for live activity
  const { latestEvent, isConnected } = useSSE<ActivityEvent>('http://localhost:5001/api/events');

  // We keep a local state of recent events to show a list, since useSSE only returns the latest
  const [events, setEvents] = React.useState<ActivityEvent[]>([]);

  React.useEffect(() => {
    if (latestEvent) {
      setEvents(prev => [latestEvent, ...prev].slice(0, 5)); // Keep last 5
    }
  }, [latestEvent]);

  // ⚡ PERFORMANCE: useMemo caches the result of this calculation.
  // It only re-runs if `projects` changes, saving CPU cycles on re-renders caused by SSE events.
  const stats = useMemo(() => {
    if (!projects) return { total: 0, inProgress: 0, completed: 0 };
    
    return {
      total: projects.length,
      inProgress: projects.filter((p: any) => p.status === 'In Progress').length,
      completed: projects.filter((p: any) => p.status === 'DONE').length,
    };
  }, [projects]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Dashboard Overview</h1>
      
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Projects</h3>
          <p className={styles.statValue}>{projectsLoading ? '...' : stats.total}</p>
        </div>
        <div className={styles.statCard}>
          <h3>In Progress</h3>
          <p className={styles.statValue}>{projectsLoading ? '...' : stats.inProgress}</p>
        </div>
        <div className={styles.statCard}>
          <h3>Completed</h3>
          <p className={styles.statValue}>{projectsLoading ? '...' : stats.completed}</p>
        </div>
      </div>

      <div className={styles.feedSection}>
        <div className={styles.feedHeader}>
          <h2>Live Activity Feed</h2>
          <span className={`${styles.statusDot} ${isConnected ? styles.online : styles.offline}`} />
        </div>
        
        <div className={styles.eventList}>
          {events.length === 0 ? (
            <p className={styles.emptyFeed}>Waiting for activity...</p>
          ) : (
            events.map(event => (
              <div key={event.id} className={styles.eventItem}>
                <span className={styles.eventTime}>
                  {event.time ? new Date(event.time).toLocaleTimeString() : ''}
                </span>
                <span className={styles.eventMessage}>{event.message}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
