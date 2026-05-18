import React, { forwardRef, InputHTMLAttributes, useId } from 'react';
import styles from './Input.module.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

/**
 * Demonstrates: forwardRef, useId, controlled vs uncontrolled compatibility
 * 
 * We use forwardRef so parent components can get a reference to the actual DOM node
 * (e.g., to call inputRef.current.focus() programmatically).
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', id, ...props }, ref) => {
    // 💡 INTERVIEW: useId generates a unique string stable across SSR/CSR.
    // We use it to link the <label htmlFor> to the <input id> for accessibility.
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className={`${styles.wrapper} ${className}`}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${styles.input} ${error ? styles.errorInput : ''}`}
          // This allows the input to be either controlled (passing value/onChange)
          // or uncontrolled (passing defaultValue/ref) naturally.
          {...props}
        />
        {error && <span className={styles.errorText}>{error}</span>}
        {helperText && !error && <span className={styles.helperText}>{helperText}</span>}
      </div>
    );
  }
);

// Required when using forwardRef to show a useful name in React DevTools
Input.displayName = 'Input';
