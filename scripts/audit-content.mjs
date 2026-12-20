import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];

function walk(dir, exts, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'cache', '.git'].includes(ent.name)) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, exts, out);
    else if (exts.some((e) => ent.name.endsWith(e))) out.push(p);
  }
  return out;
}

// 1. Check zero machine-local absolute paths anywhere in repo docs/scripts/data
const FORBIDDEN_PREFIX = '/' + 'Users' + '/';
for (const fp of walk(ROOT, ['.md', '.ts', '.mts', '.vue', '.mjs', '.py', '.json', '.css'])) {
  const txt = fs.readFileSync(fp, 'utf8');
  if (txt.includes(FORBIDDEN_PREFIX)) {
    errors.push(`Local path leak: ${path.relative(ROOT, fp)}`);
  }
}

// 2. Check Markdown hygiene on docs/**/*.md
const mdFiles = walk(path.join(ROOT, 'docs'), ['.md']);
for (const fp of mdFiles) {
  const rel = path.relative(ROOT, fp);
  const txt = fs.readFileSync(fp, 'utf8');
  const body = txt.replace(/^---[\s\S]*?---\n/, '');
  // Check duplicate H2
  const h2s = [...body.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
  const seen = new Set();
  for (const h of h2s) {
    if (seen.has(h)) errors.push(`Duplicate H2 in ${rel}: ${h}`);
    seen.add(h);
  }
  // Check bare URL adjacent to CJK punctuation
  if (/https?:\/\/[^\s\)\]]+[。，；、！？」』）]/.test(body)) {
    errors.push(`Bare URL adjacent to CJK punctuation in ${rel}`);
  }
}

// 3. Check built HTML for unparsed ** outside code/pre/script/style
const dist = path.join(ROOT, 'docs/.vitepress/dist');
if (fs.existsSync(dist)) {
  for (const fp of walk(dist, ['.html'])) {
    const html = fs.readFileSync(fp, 'utf8');
    const clean = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<pre[\s\S]*?<\/pre>/gi, '')
      .replace(/<code[\s\S]*?<\/code>/gi, '')
      .replace(/<[^>]+>/g, ' ');
    if (clean.includes('**')) {
      errors.push(`Unparsed ** found in rendered HTML: ${path.relative(dist, fp)}`);
    }
  }
}

if (errors.length) {
  console.error('[content:audit] FAIL:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`[content:audit] PASS — ${mdFiles.length} Markdown files checked; 0 local paths, 0 duplicate H2, 0 unparsed **.`);
