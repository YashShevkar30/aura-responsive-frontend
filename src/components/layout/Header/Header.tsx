import React from 'react';

export const Header: React.FC<React.HTMLAttributes<HTMLElement>> = ({ children, style, ...props }) => {
  return (
    <header
      style={{
        padding: 'var(--spacing-4) var(--spacing-8)',
        backgroundColor: 'var(--color-primary-base)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        ...style
      }}
      {...props}
    >
      {children}
    </header>
  );
};
