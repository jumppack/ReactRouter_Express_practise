import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [token, setToken] = useLocalStorage<string | null>('auth_token', null);
  const [user, setUser] = useState<User | null>(null);

  // 💡 INTERVIEW: We use useCallback here so the login function has a stable reference.
  // If we passed it in the context value without useCallback, it would be recreated
  // every render, potentially causing unnecessary re-renders in consumers.
  const login = useCallback((newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
  }, [setToken]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, [setToken]);

  // Simulate fetching user data if we have a token but no user (e.g. on page refresh)
  useEffect(() => {
    if (token && !user) {
      // In a real app, you'd fetch `/api/auth/me` here
      const fetchUser = async () => {
        try {
          const response = await fetch('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (response.ok) {
            const data = await response.json();
            setUser(data.user);
          } else {
            // Token invalid
            logout();
          }
        } catch (error) {
          console.error('Failed to fetch user', error);
          // Wait to logout, maybe backend is just down.
        }
      };
      
      fetchUser();
    }
  }, [token, user, logout]);

  // ⚡ PERFORMANCE: useMemo prevents the context value object from being recreated every render,
  // which would force all context consumers to re-render.
  const value = useMemo(() => ({
    user,
    token,
    isLoggedIn: !!token,
    login,
    logout
  }), [user, token, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
