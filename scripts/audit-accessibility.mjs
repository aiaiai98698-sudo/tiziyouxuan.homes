import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'docs/.vitepress/dist');
const errors = [];

function walkHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, out);
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = walkHtml(DIST);
for (const fp of files) {
  const rel = path.relative(DIST, fp).replace(/\\/g, '/');
  const html = fs.readFileSync(fp, 'utf8');
  if (!/<html[^>]*lang="zh-CN"/i.test(html)) errors.push(`Missing lang="zh-CN": ${rel}`);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) errors.push(`Expected 1 <h1>, got ${h1Count}: ${rel}`);
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt="[^"]+"/i.test(m[0])) errors.push(`<img> missing alt text in ${rel}`);
  }
}

if (errors.length) {
  console.error('[audit:accessibility] FAIL:\n' + errors.slice(0, 20).join('\n'));
  process.exit(1);
}
console.log(`[audit:accessibility] PASS — ${files.length} pages passed lang, single-H1, and image alt checks.`);
