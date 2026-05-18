import React, { useDeferredValue, useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { Input } from '../components/common/Input';
import styles from './ProjectsPage.module.css';

interface Project {
  id: string;
  name: string;
  status: string;
  dueDate: string;
}

/**
 * Demonstrates: useSearchParams, useDeferredValue, Programmatic Navigation
 */
export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // 💡 INTERVIEW: We initialize state from the URL so the URL acts as the single source of truth.
  // This allows users to share a link with a search pre-filled!
  const initialSearch = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  // 💡 INTERVIEW: useDeferredValue delays the update of this value.
  // When typing fast, `searchTerm` updates immediately (making the input feel snappy),
  // but `deferredSearchTerm` lags behind slightly, preventing the expensive fetch 
  // or render from blocking the main thread while typing.
  const deferredSearchTerm = useDeferredValue(searchTerm);

  // Sync state to URL
  useEffect(() => {
    if (deferredSearchTerm) {
      setSearchParams({ q: deferredSearchTerm });
    } else {
      setSearchParams({});
    }
  }, [deferredSearchTerm, setSearchParams]);

  // Fetch based on deferred term
  const { data: projects, isLoading } = useFetch<Project[]>(
    `http://localhost:5001/api/projects${deferredSearchTerm ? `?search=${deferredSearchTerm}` : ''}`
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Projects</h1>
        <div className={styles.searchBox}>
          <Input 
            placeholder="Search projects..." 
            value={searchTerm}
            onChange={(e: any) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className={`${styles.grid} ${isLoading ? styles.loading : ''}`}>
        {projects?.length === 0 && !isLoading && (
          <p className={styles.empty}>No projects found matching "{searchTerm}"</p>
        )}
        
        {projects?.map((project: any) => (
          <div 
            key={project.id} 
            className={styles.card}
            onClick={() => navigate(`/projects/${project.id}`)}
          >
            <h3>{project.name}</h3>
            <div className={styles.cardFooter}>
              <span className={styles.status}>{project.status}</span>
              <span className={styles.date}>Due: {project.dueDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
