import React from 'react';
import { useAuth } from '../contexts/AuthContext';

/**
 * Demonstrates: Role-based rendering
 */
export default function AdminPage() {
  const { user } = useAuth();

  // This check is a backup; RequireAuth usually handles this at the route level
  if (user?.role !== 'admin') {
    return <div>Access Denied</div>;
  }

  return (
    <div>
      <h1 style={{ color: 'var(--color-danger)' }}>Admin Panel</h1>
      <p style={{ color: 'var(--text-secondary)' }}>
        Only users with the admin role can see this page.
      </p>

      <div style={{ 
        marginTop: '2rem', 
        padding: '2rem', 
        background: 'hsla(348, 83%, 47%, 0.1)', 
        border: '1px solid var(--color-danger)',
        borderRadius: 'var(--radius-lg)'
      }}>
        <h2>Danger Zone</h2>
        <p>System configuration and sensitive controls go here.</p>
      </div>
    </div>
  );
}
