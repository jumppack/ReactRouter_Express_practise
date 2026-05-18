import React from 'react';
import { useParams, Outlet, useNavigate, useLocation, useOutletContext } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import styles from './ProjectDetailPage.module.css';

interface Project {
  id: string;
  name: string;
  status: string;
}

/**
 * Demonstrates: Nested Routes with Outlet, useParams, Context via Outlet
 */
export default function ProjectDetailPage() {
  // 💡 INTERVIEW: useParams reads dynamic segments from the URL defined in App.tsx as `/projects/:id`
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { data: project, isLoading, error } = useFetch<Project>(`http://localhost:5001/api/projects/${id}`);

  // Determine active tab from URL to keep Tabs context in sync with the Router
  const currentTab = location.pathname.endsWith('settings') ? 'settings' : 'board';

  const handleTabChange = (tabId: string) => {
    navigate(`/projects/${id}/${tabId}`);
  };

  if (isLoading) return <div>Loading project...</div>;
  if (error || !project) return <div>Project not found</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={() => navigate('/projects')}>
          &larr; Back to Projects
        </button>
        <h1>{project.name}</h1>
        <span className={styles.status}>{project.status}</span>
      </div>

      <div className={styles.tabsContainer}>
        <div className={styles.fakeTabs}>
          <button 
            className={`${styles.tabBtn} ${currentTab === 'board' ? styles.activeTab : ''}`}
            onClick={() => handleTabChange('board')}
          >
            Task Board
          </button>
          <button 
            className={`${styles.tabBtn} ${currentTab === 'settings' ? styles.activeTab : ''}`}
            onClick={() => handleTabChange('settings')}
          >
            Settings
          </button>
        </div>
      </div>

      <div className={styles.content}>
        {/* 💡 INTERVIEW: Outlet renders the nested child route components here */}
        {/* We can pass context down to child routes! */}
        <Outlet context={{ project }} />
      </div>
    </div>
  );
}

// Helper hook for child routes to access the project
export function useProjectContext() {
  return useOutletContext<{ project: Project }>();
}
