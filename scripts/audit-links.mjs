import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'docs/.vitepress/dist');
const broken = [];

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
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const target = m[1];
    if (target.startsWith('//') || target.startsWith('/assets/') || target.startsWith('/pagefind/')) continue;
    if (target === '/') continue;
    const asFile = path.join(DIST, target);
    const asDir = path.join(DIST, target, 'index.html');
    if (!fs.existsSync(asFile) && !fs.existsSync(asDir)) {
      broken.push(`${rel} -> ${target}`);
    }
  }
}

const uniq = [...new Set(broken)];
if (uniq.length) {
  console.error('[audit:links] FAIL:\n' + uniq.slice(0, 25).join('\n'));
  process.exit(1);
}
console.log(`[audit:links] PASS — ${files.length} HTML files checked, 0 broken internal links.`);
