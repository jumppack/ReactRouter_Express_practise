import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

/**
 * Demonstrates: Catch-all routes
 */
export default function NotFoundPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      textAlign: 'center',
      padding: 'var(--spacing-4)',
      background: 'var(--bg-main)'
    }}>
      <h1 style={{ fontSize: '6rem', color: 'var(--color-primary)', margin: 0 }}>404</h1>
      <h2 style={{ marginBottom: 'var(--spacing-6)' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-6)', maxWidth: '400px' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <Button>Return Home</Button>
      </Link>
    </div>
  );
}
