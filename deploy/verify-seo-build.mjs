import assert from 'node:assert/strict';
import {estimateTerrace} from '../frontend/src/lib/siteEnhancements.js';
assert.deepEqual(estimateTerrace(1000,'terrace','moderate'),{min:80000,max:150000});
for(const args of [[0,'terrace','minor'],[-1,'terrace','minor'],[1000,'cracks','minor'],[1000,'terrace','severe'],[Infinity,'terrace','minor']]) assert.equal(estimateTerrace(...args),null);
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../frontend/dist');
const read = (p) => readFileSync(resolve(dist, p), 'utf8');
const origin = 'https://91skylineworks.com';
const sitemap = read('sitemap.xml');
assert(sitemap.includes(origin+'/portfolio/beltola-rooftop-heatproofing</loc>'), 'Missing Beltola project');
for(const image of ['before','coat-1','coat-2','coat-3','final']) assert(readFileSync(resolve(dist,'images/projects/beltola-rooftop-heatproofing/'+image+'.webp')).length>0,'Missing Beltola photo '+image);
assert(read('404.html').includes('noindex'), 'Missing noindex 404 page');
for (const route of ['/estimate','/engineering','/guwahati/structural-audit','/guwahati/apartment-waterproofing','/guwahati/foundation-settlement']) assert(sitemap.includes(origin+route+'</loc>'),'Missing new sitemap route: '+route);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert(urls.length > 0, 'Empty sitemap');
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
assert(urls.includes(origin + '/'), 'Missing canonical homepage');
for (const url of urls) {
  const u = new URL(url);
  assert.equal(u.origin, origin);
  assert(!u.pathname.includes('//'), 'Repeated slash: ' + url);
  assert(u.pathname === '/' || !u.pathname.endsWith('/'), 'Noncanonical trailing slash: ' + url);
  const html = read(u.pathname === '/' ? 'index.html' : u.pathname.slice(1) + '/index.html');
  assert(html.includes('<link rel="canonical" href="' + url + '"'), 'Canonical mismatch: ' + url);
}
const manifest = JSON.parse(read('.vite/manifest.json'));
const entry = Object.keys(manifest).find(k => manifest[k].isEntry && k === 'index.html');
assert(entry, 'Missing Vite entry');
const seen = new Set();
function walk(key) {
  if (seen.has(key)) return;
  seen.add(key);
  const chunk = manifest[key];
  assert(chunk, 'Missing manifest chunk: ' + key);
  assert(!/leaflet|EarthquakeMap/i.test(key + ' ' + chunk.file), 'Map in initial dependency graph: ' + key);
  for (const child of chunk.imports || []) walk(child);
}
walk(entry);
assert(Object.keys(manifest).some(k => /EarthquakeMap/i.test(k)), 'Expected lazy map chunk missing');
console.log('[seo] validated ' + urls.length + ' canonical pages and initial chunk graph');
