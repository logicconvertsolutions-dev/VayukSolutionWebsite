// Build-time entry: renders a page to HTML for prerender.js.
export { industries } from './industries';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export const render = (path: string) =>
  renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  );
