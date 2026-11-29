// Build-time entry: renders the home page to HTML for prerender.js.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export const render = () =>
  renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
