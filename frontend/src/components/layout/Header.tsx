import React from 'react';
import { Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Button } from '../common/Button';
import styles from './Header.module.css';

/**
 * Demonstrates: Consuming Contexts (Theme, Auth)
 */
export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.header}>
      <div className={styles.searchContainer}>
        {/* We'll implement global search later or leave empty for design */}
      </div>
      
      <div className={styles.actions}>
        <button 
          onClick={toggleTheme} 
          className={styles.iconBtn}
          aria-label="Toggle Theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <span className={styles.userName}>{user?.name}</span>
          <Button variant="ghost" size="sm" onClick={logout} className={styles.logoutBtn}>
            <LogOut size={16} />
            <span className="sr-only">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
};
