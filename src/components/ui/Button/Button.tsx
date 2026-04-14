import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseClass = styles.button;
  const variantClass = variant === 'secondary' ? styles['button--secondary'] : '';
  const combinedClass = [baseClass, variantClass, className].filter(Boolean).join(' ');

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
};
