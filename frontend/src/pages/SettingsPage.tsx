import React, { useId } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from '../components/common/Button';

/**
 * Demonstrates: Consuming Contexts, useId for forms
 */
export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  // 💡 INTERVIEW: useId generates stable IDs across SSR and CSR.
  const themeId = useId();
  const notifId = useId();

  return (
    <div style={{ maxWidth: '600px' }}>
      <h1>Settings</h1>
      
      <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <label htmlFor={themeId} style={{ fontWeight: 600 }}>Appearance</label>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Toggle between light and dark mode.
            </p>
          </div>
          <Button id={themeId} variant="secondary" onClick={toggleTheme}>
            {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
          </Button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <label htmlFor={notifId} style={{ fontWeight: 600 }}>Notifications</label>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Enable email notifications for tasks.
            </p>
          </div>
          <input type="checkbox" id={notifId} defaultChecked />
        </div>
      </div>
    </div>
  );
}
