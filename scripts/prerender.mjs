// Pre-render the React app into dist/index.html so the page is real HTML before JS runs.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
const file = resolve(root, 'dist/index.html');
const html = readFileSync(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('dist/index.html is missing the <!--app--> marker');
writeFileSync(file, html.replace('<!--app-->', render()));
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerendered dist/index.html');
