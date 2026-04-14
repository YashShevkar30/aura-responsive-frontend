/* Optimization utilities to eliminate redundant renders */
import React from 'react';

export function withMemoization<T extends React.ComponentType<any>>(
  Component: T,
  propsAreEqual?: (prevProps: Readonly<React.ComponentProps<T>>, nextProps: Readonly<React.ComponentProps<T>>) => boolean
) {
  return React.memo(Component, propsAreEqual);
}
