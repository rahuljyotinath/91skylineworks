#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'fonts');
const copies = [
  ['node_modules/@fontsource/archivo/files/archivo-latin-400-normal.woff2', 'archivo-400.woff2'],
  ['node_modules/@fontsource/archivo/files/archivo-latin-600-normal.woff2', 'archivo-600.woff2'],
  ['node_modules/@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2', 'archivo-black-400.woff2'],
  [
    'node_modules/@fontsource/spline-sans-mono/files/spline-sans-mono-latin-400-normal.woff2',
    'spline-mono-400.woff2',
  ],
];

fs.mkdirSync(outDir, { recursive: true });
for (const [rel, name] of copies) {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) {
    console.error('[fonts] missing', src, '— run npm install');
    process.exit(1);
  }
  fs.copyFileSync(src, path.join(outDir, name));
}