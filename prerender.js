// Runs after the client and server builds: renders the home page into dist/index.html and each
// industry page into dist/industries/<slug>/index.html, so phones see the page before the
// JavaScript has downloaded and run, and search engines can read every page.
import fs from 'node:fs';
import { render, industries } from './dist-server/entry-server.js';

const SITE = 'https://www.vayuksolutions.ca';
const file = 'dist/index.html';
const placeholder = '<div id="root"></div>';
let template = fs.readFileSync(file, 'utf8');
if (!template.includes(placeholder)) throw new Error(`prerender: ${placeholder} not found in ${file}`);

// Preload the headline font so the large heading does not re-flow when it arrives.
const font = fs.readdirSync('dist/assets').find(f => /^plus-jakarta-sans-latin-700-normal-.*\.woff2$/.test(f));
if (!font) throw new Error('prerender: headline font not found in dist/assets');
template = template.replace('</head>', `  <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>\n</head>`);
// Inline the stylesheet (about 5 KB compressed): the phone no longer waits for a second
// round trip after the HTML before it can paint.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/);
if (!cssLink) throw new Error('prerender: stylesheet link not found');
const css = fs.readFileSync(`dist/assets/${cssLink[1]}`, 'utf8');
template = template.replace(cssLink[0], () => `<style>${css}</style>`);

const escapeAttr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Swaps the home page's title, description and URLs for a page's own.
const withHead = (html, { title, description, url }) => {
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`],
    [/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`],
    [/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(title)}$2`],
    [/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`],
    [/(<meta property="twitter:url" content=")[^"]*(")/, `$1${url}$2`],
    [/(<meta property="twitter:title" content=")[^"]*(")/, `$1${escapeAttr(title)}$2`],
    [/(<meta property="twitter:description" content=")[^"]*(")/, `$1${escapeAttr(description)}$2`],
  ];
  for (const [re, to] of swaps) {
    if (!re.test(html)) throw new Error(`prerender: ${re} not found in index.html`);
    html = html.replace(re, to);
  }
  return html;
};

const page = (path, head) => {
  let html = template.replace(placeholder, () => `<div id="root">${render(path)}</div>`);
  return head ? withHead(html, head) : html;
};

fs.writeFileSync(file, page('/'));
for (const industry of industries) {
  const dir = `dist/industries/${industry.slug}`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/index.html`, page(`/industries/${industry.slug}`, {
    title: industry.title,
    description: industry.metaDescription,
    url: `${SITE}/industries/${industry.slug}`,
  }));
}

fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...industries.map(i => `/industries/${i.slug}`)].map(p => `  <url>\n    <loc>${SITE}${p}</loc>\n  </url>`).join('\n')}
</urlset>
`);

fs.rmSync('dist-server', { recursive: true, force: true });
console.log(`prerender: home page and ${industries.length} industry pages written into dist/`);
