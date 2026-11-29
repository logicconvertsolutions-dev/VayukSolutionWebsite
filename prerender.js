// Runs after the client and server builds: puts the rendered home page into dist/index.html,
// so phones see the page before the JavaScript has downloaded and run.
import fs from 'node:fs';
import { render } from './dist-server/entry-server.js';

const file = 'dist/index.html';
const placeholder = '<div id="root"></div>';
const html = fs.readFileSync(file, 'utf8');
if (!html.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in ${file}`);
fs.writeFileSync(file, html.replace(placeholder, `<div id="root">${render()}</div>`));
fs.rmSync('dist-server', { recursive: true, force: true });
console.log('prerender: home page written into', file);
