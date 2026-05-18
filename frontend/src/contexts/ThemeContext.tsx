import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type Theme = 'light' | 'dark';

// Interface defining what our context provides
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// Create the context. We export it so it can be consumed, but typically
// we prefer to export a custom hook like `useTheme` instead (see below).
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 💡 INTERVIEW: PropsWithChildren is a utility type that automatically adds `{ children?: ReactNode }`
export const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  // Use our custom hook to persist the theme choice
  const [theme, setTheme] = useLocalStorage<Theme>('app-theme', 'light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Sync theme with the DOM so CSS variables take effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to consume the ThemeContext easily
export const useTheme = () => {
  const context = useContext(ThemeContext);
  // 💡 INTERVIEW: This check ensures the hook is only used inside the Provider.
  // It prevents confusing runtime errors if someone forgets to wrap the app.
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
