import fs from 'node:fs';
const sm = fs.readFileSync('docs/.vitepress/dist/sitemap.xml', 'utf8');
console.log('[sitemap] URLs in built sitemap.xml:', (sm.match(/<loc>/g) || []).length);
