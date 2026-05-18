import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import styles from './LoginPage.module.css';

/**
 * Demonstrates: Controlled Forms, Form Validation, useNavigate, Context Consumption
 */
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to where they came from or default to home
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // 💡 INTERVIEW: Prevents the default browser form submission (page reload)
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await response.json();
      login(data.token, data.user);
      
      // Navigate programmatically after successful side effect
      navigate(from, { replace: true });
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h2>Welcome to DevDash</h2>
          <p>Sign in to access your projects</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <div className={styles.errorAlert}>{error}</div>}
          
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={(e: any) => setEmail(e.target.value)} // Controlled input
            placeholder="admin@test.com"
            disabled={isLoading}
          />
          
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e: any) => setPassword(e.target.value)} // Controlled input
            placeholder="password"
            disabled={isLoading}
          />
          
          <Button type="submit" isLoading={isLoading} className={styles.submitBtn}>
            Sign In
          </Button>

          <div className={styles.hint}>
            <p>Demo accounts:</p>
            <code>admin@test.com / password</code><br />
            <code>demo@test.com / password</code>
          </div>
        </form>
      </div>
    </div>
  );
}
