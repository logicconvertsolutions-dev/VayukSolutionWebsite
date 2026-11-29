// Runs after the client and server builds: puts the rendered home page into dist/index.html,
// so phones see the page before the JavaScript has downloaded and run.
import fs from 'node:fs';
import { render } from './dist-server/entry-server.js';

const file = 'dist/index.html';
const placeholder = '<div id="root"></div>';
let html = fs.readFileSync(file, 'utf8');
if (!html.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in ${file}`);
html = html.replace(placeholder, `<div id="root">${render()}</div>`);

// Preload the headline font so the large heading does not re-flow when it arrives.
const font = fs.readdirSync('dist/assets').find(f => /^plus-jakarta-sans-latin-700-normal-.*\.woff2$/.test(f));
if (!font) throw new Error('prerender: headline font not found in dist/assets');
html = html.replace('</head>', `  <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>\n</head>`);
// Inline the stylesheet (about 5 KB compressed): the phone no longer waits for a second
// round trip after the HTML before it can paint.
const cssLink = html.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error('prerender: stylesheet link not found');
const css = fs.readFileSync(`dist/assets/${cssLink[1]}`, 'utf8');
html = html.replace(cssLink[0], () => `<style>${css}</style>`);
fs.writeFileSync(file, html);
fs.rmSync('dist-server', { recursive: true, force: true });
console.log('prerender: home page written into', file);
