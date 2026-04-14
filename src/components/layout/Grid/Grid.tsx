import React from 'react';

export const Grid: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, style, ...props }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 'var(--spacing-6)',
        ...style
      }}
      {...props}
    >
      {children}
    </div>
  );
};
