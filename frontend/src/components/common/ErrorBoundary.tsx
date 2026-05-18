import React, { Component, ErrorInfo, ReactNode } from 'react';
import styles from './ErrorBoundary.module.css';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Demonstrates: Error Boundaries (Class Component necessity)
 * 
 * 💡 INTERVIEW: Currently, there is NO hook equivalent for Error Boundaries.
 * They MUST be implemented as class components using `getDerivedStateFromError`
 * or `componentDidCatch`.
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // You can also log the error to an error reporting service here
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className={styles.container}>
          <div className={styles.box}>
            <h2>Something went wrong.</h2>
            <p className={styles.errorMsg}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              className={styles.resetBtn}
              onClick={() => this.setState({ hasError: false, error: null })}
            >
              Try again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
