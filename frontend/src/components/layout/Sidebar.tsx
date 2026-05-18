import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Users, Settings, ShieldAlert, UserCircle } from 'lucide-react';
import styles from './Sidebar.module.css';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Demonstrates: NavLink with active styling
 */
export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  const links = [
    { to: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { to: '/projects', label: 'Projects', icon: <FolderKanban size={20} /> },
    { to: '/team', label: 'Team', icon: <Users size={20} /> },
    { to: '/profile', label: 'Profile', icon: <UserCircle size={20} /> },
    { to: '/settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>DevDash</div>
      <nav className={styles.nav}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `${styles.link} ${isActive ? styles.active : ''}`
            }
            end={link.to === '/'} // Exact match for home route
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
        
        {/* Admin only route */}
        {user?.role === 'admin' && (
          <NavLink
            to="/admin"
            className={({ isActive }) => 
              `${styles.link} ${styles.adminLink} ${isActive ? styles.active : ''}`
            }
          >
            <ShieldAlert size={20} />
            <span>Admin Panel</span>
          </NavLink>
        )}
      </nav>
    </aside>
  );
};
