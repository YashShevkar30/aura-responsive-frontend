# Aura: Responsive Frontend Surface

Aura is a high-performance web component library built with React, TypeScript, and a modular CSS architecture.

## Overview
- **Framework:** React + TypeScript
- **Styling:** Vanilla CSS with custom properties (CSS variables)
- **Performance:** Implements utilities eliminating redundant DOM rerenders.

## Features
- **Design System:** Comprehensive CSS variables for typography, spacing, and colors.
- **Component Library:** Reusable components like Button, Card, Header, and Grid.
- **Dark Mode:** Built-in ThemeContext for dynamic theming.
- **Optimized Rendering:** Advanced hooks and memoization.
 
## Project Structure
```text
src/
├── components/
│   ├── ui/
│   │   ├── Button/
│   │   └── Card/
│   └── layout/
│       ├── Header/
│       └── Grid/
├── context/
│   └── ThemeContext.tsx
├── hooks/
│   ├── useDebounce.ts
│   └── useMemoizedCallback.ts
├── styles/
│   ├── variables.css
│   ├── reset.css
│   └── animations.css
└── utils/
    └── performance.ts
```

## Setup Instructions

1. Install dependencies
```bash
npm install
```

2. Start development server
```bash
npm run dev
```

3. Build production bundle
```bash
npm run build
```
