import React from 'react';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, style, ...props }) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-background-light)',
        borderRadius: 'var(--border-radius-lg)',
        padding: 'var(--spacing-6)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
};
