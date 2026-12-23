// GitHub Pages only serves files that exist. This copies index.html into a
// folder for every route, so /projects or /contact can be opened or refreshed
// directly. 404.html covers every other address.
import { copyFileSync, mkdirSync } from 'node:fs';
import { projects } from '../src/data/projects.js';

const routes = [
  'about',
  'experience',
  'projects',
  ...projects.map((p) => `projects/${p.slug}`),
  'skills',
  'education',
  'contact',
];

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${route}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`Created ${routes.length} route pages and 404.html`);
