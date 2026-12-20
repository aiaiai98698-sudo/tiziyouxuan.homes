import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const INDEXABLE = process.env.INDEXABLE !== 'false';
const errors = [];

if (!fs.existsSync(DIST)) {
  console.error('[audit:seo] dist/ missing — run npm run build first.');
  process.exit(1);
}

// 1. Check robots.txt matches INDEXABLE dynamically
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
if (INDEXABLE) {
  if (!robots.includes('Allow: /') || !robots.includes('Sitemap: https://tiziyouxuan.homes/sitemap.xml')) {
    errors.push('robots.txt invalid for INDEXABLE=true');
  }
} else if (!robots.includes('Disallow: /')) {
  errors.push('robots.txt invalid for INDEXABLE=false');
}

// 2. Check _headers does NOT contain X-Robots-Tag: noindex
if (fs.existsSync(path.join(DIST, '_headers'))) {
  const hdr = fs.readFileSync(path.join(DIST, '_headers'), 'utf8');
  if (/X-Robots-Tag:\s*noindex/i.test(hdr)) errors.push('_headers must never set X-Robots-Tag: noindex');
}

// 3. Check HTML files
function walkHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, out);
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walkHtml(DIST);
let faqChecked = 0;
for (const fp of htmlFiles) {
  const rel = path.relative(DIST, fp).replace(/\\/g, '/');
  const html = fs.readFileSync(fp, 'utf8');
  if (!html.includes('rel="canonical"')) errors.push(`Missing canonical: ${rel}`);
  if (rel === '404.html') {
    if (!html.includes('noindex,nofollow')) errors.push('404.html must emit noindex,nofollow');
  } else if (rel.startsWith('tools/shortlist/')) {
    if (!html.includes('noindex,nofollow')) errors.push('shortlist must emit noindex,nofollow');
  } else if (INDEXABLE) {
    if (!html.includes('content="index,follow"')) errors.push(`Expected index,follow: ${rel}`);
  } else if (!html.includes('content="noindex,nofollow"')) {
    errors.push(`Expected noindex,nofollow in preview: ${rel}`);
  }

  // Verify explicit width & height on all <img>
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/\bwidth=/i.test(tag) || !/\bheight=/i.test(tag)) {
      errors.push(`<img> missing explicit width/height in ${rel}: ${tag.slice(0, 80)}`);
    }
  }

  // Verify FAQPage JSON-LD questions match visible DOM text
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const lm of ldMatches) {
    try {
      const json = JSON.parse(lm[1]);
      for (const node of json['@graph'] || []) {
        if (node['@type'] === 'FAQPage') {
          for (const qObj of node.mainEntity || []) {
            faqChecked++;
            const qName = qObj.name;
            if (!html.includes(qName.replace(/&/g, '&amp;')) && !html.includes(qName)) {
              errors.push(`FAQ mismatch in ${rel}: "${qName}" not found verbatim in HTML`);
            }
          }
        }
      }
    } catch (e) {
      errors.push(`Invalid JSON-LD in ${rel}: ${e.message}`);
    }
  }
}

// 4. Verify sitemap.xml has real per-URL lastmod and rss.xml exists
const sm = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const locCount = (sm.match(/<loc>/g) || []).length;
const modCount = (sm.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length;
if (locCount === 0 || locCount !== modCount) {
  errors.push(`sitemap.xml invalid: loc=${locCount} lastmod=${modCount}`);
}
if (!fs.existsSync(path.join(DIST, 'rss.xml'))) {
  errors.push('rss.xml missing from dist/');
} else {
  const rss = fs.readFileSync(path.join(DIST, 'rss.xml'), 'utf8');
  if (!rss.includes('<rss version="2.0"') || !rss.includes('<item>')) {
    errors.push('rss.xml invalid structure');
  }
}

if (errors.length) {
  console.error('[audit:seo] FAIL:\n' + errors.slice(0, 20).join('\n'));
  process.exit(1);
}
console.log(`[audit:seo] PASS — ${htmlFiles.length} HTML files, ${locCount} sitemap URLs, ${faqChecked} FAQPage items synced, INDEXABLE=${INDEXABLE}.`);
