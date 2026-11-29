import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// index.html already contains the prerendered home page (see prerender.js), so React attaches
// to it instead of rebuilding it. The legal pages are not prerendered, so those render fresh.
const isLegalPage = window.location.hash === '#/privacy' || window.location.hash === '#/terms';
if (rootElement.hasChildNodes() && !isLegalPage) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  rootElement.replaceChildren();
  ReactDOM.createRoot(rootElement).render(app);
}
