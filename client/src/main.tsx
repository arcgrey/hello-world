// main.tsx
// The React entry point. This file does one job:
// it finds the <div id="root"> element in index.html
// and mounts the App component into it. StrictMode is
// a React wrapper that highlights potential problems
// during development (it does nothing in production).

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root') as HTMLElement;

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);