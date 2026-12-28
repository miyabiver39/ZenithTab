// Entry point only: keep components out of this file. In dev, CRXJS loads it as
// `newtab.tsx?import`, and React Fast Refresh makes a file with components
// import itself without that query, which would run createRoot() twice.
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

const rootElement = document.getElementById('zenith-root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}
