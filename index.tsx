import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Fonts are served from this site (latin subset; the weights the site uses) instead of Google Fonts,
// which cost phones an extra connection to a second server before text could render.
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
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
// to it instead of rebuilding it. The legal pages (#/privacy, #/terms on the home page) are not
// prerendered, so those render fresh. Industry pages are prerendered at their own paths.
const isLegalPage = window.location.hash === '#/privacy' || window.location.hash === '#/terms';
if (rootElement.hasChildNodes() && !isLegalPage) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  rootElement.replaceChildren();
  ReactDOM.createRoot(rootElement).render(app);
}
