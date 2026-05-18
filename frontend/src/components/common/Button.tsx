import React, { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

// Demonstrates: Union Types for Variants
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

// Demonstrates: Extending native HTML attributes
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

// Demonstrates: React.FC with generic props, destructured props with defaults
export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  // We use CSS modules for styling, combining local classes with passed className
  const classes = [
    styles.btn,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    isLoading ? styles.loading : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button 
      className={classes} 
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <span className={styles.spinner} /> : null}
      {/* Wrap children so we can hide them when loading or add flex gap */}
      <span className={styles.content}>{children}</span>
    </button>
  );
};
