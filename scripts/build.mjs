import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const SITE_URL = 'https://tiziyouxuan.homes';
const INDEXABLE = process.env.INDEXABLE !== 'false';

console.log(`[build] INDEXABLE=${INDEXABLE} (default true unless INDEXABLE=false)`);

// 1. Run VitePress build
execSync('npx vitepress build docs', { stdio: 'inherit', env: { ...process.env } });

// 2. Write dynamic robots.txt
const robotsTxt = INDEXABLE
  ? `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

// 2b. Ensure 404.html contains real static Chinese <h1> and navigation even without JS
const notFoundPath = path.join(DIST, '404.html');
if (fs.existsSync(notFoundPath)) {
  const nfHtml = fs.readFileSync(notFoundPath, 'utf8');
  if (!nfHtml.includes('<h1')) {
    const fallback404 = `<div id="app"><main style="max-width:780px;margin:72px auto;padding:0 24px;font-family:-apple-system,'PingFang SC',sans-serif;color:#24363D;"><h1 style="color:#082D38;">页面未找到（404）</h1><p>很抱歉，你访问的地址在梯子优选（tiziyouxuan.homes）不存在或已调整。</p><ul><li><a href="/">返回梯子优选首页</a></li><li><a href="/comparisons/monthly-25/">查看 25 元六款月付横评</a></li><li><a href="/brands/">浏览 34 家机场品牌数据库</a></li><li><a href="/tools/compare/">进入同价横评台</a></li></ul></main></div>`;
    fs.writeFileSync(notFoundPath, nfHtml.replace('<div id="app"></div>', fallback404), 'utf8');
  }
}

// 3. Generate sitemap.xml with real per-URL dateModified from source markdown frontmatter
function collectMd(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.vitepress' || ent.name === 'public') continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) collectMd(p, out);
    else if (ent.name.endsWith('.md')) out.push(p);
  }
  return out;
}

const mdFiles = collectMd(path.join(ROOT, 'docs'));
const urls = [];
for (const fp of mdFiles) {
  const rel = path.relative(path.join(ROOT, 'docs'), fp).replace(/\\/g, '/');
  if (rel === '404.md') continue;
  const raw = fs.readFileSync(fp, 'utf8');
  if (/^noindex:\s*true$/m.test(raw)) continue;
  const modMatch = raw.match(/^dateModified:\s*(\d{4}-\d{2}-\d{2})/m);
  const statDate = fs.statSync(fp).mtime.toISOString().slice(0, 10);
  const lastmod = modMatch ? modMatch[1] : statDate;
  const urlPath = rel === 'index.md' ? '/' : '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '.html');
  urls.push({ loc: `${SITE_URL}${urlPath}`, lastmod });
}
urls.sort((a, b) => a.loc.localeCompare(b.loc));

const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`[build] sitemap.xml generated with ${urls.length} indexable URLs.`);

// 3b. Generate rss.xml for core research, comparisons, scenarios & flagship brand pages
const escXml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const rssItems = [];
for (const fp of mdFiles) {
  const rel = path.relative(path.join(ROOT, 'docs'), fp).replace(/\\/g, '/');
  if (rel === '404.md' || rel === 'sitemap/index.md') continue;
  if (rel.startsWith('brands/') && rel !== 'brands/index.md' && rel !== 'brands/guangsuyun/index.md') continue;
  const raw = fs.readFileSync(fp, 'utf8');
  if (/^noindex:\s*true$/m.test(raw)) continue;
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---/);
  const fm = fmMatch ? fmMatch[1] : '';
  const title = (fm.match(/^title:\s*["']?(.+?)["']?$/m)?.[1] || rel).trim();
  const desc = (fm.match(/^description:\s*["']?(.+?)["']?$/m)?.[1] || '').trim();
  const mod = fm.match(/^dateModified:\s*(\d{4}-\d{2}-\d{2})/m)?.[1] || '2026-12-20';
  const urlPath = rel === 'index.md' ? '/' : '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '.html');
  rssItems.push({
    title,
    desc,
    link: `${SITE_URL}${urlPath}`,
    pubDate: new Date(`${mod}T08:00:00+08:00`).toUTCString(),
    mod,
  });
}
rssItems.sort((a, b) => b.mod.localeCompare(a.mod) || a.link.localeCompare(b.link));
const rssXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
  '  <channel>',
  '    <title>梯子优选｜同价套餐横评与消费价值研究</title>',
  `    <link>${SITE_URL}/</link>`,
  '    <description>同样的预算，选得更明白。独立第三方机场横向评测、同价对比与消费决策研究。</description>',
  '    <language>zh-CN</language>',
  `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
  ...rssItems.map(
    (it) =>
      `    <item><title>${escXml(it.title)}</title><link>${escXml(it.link)}</link><guid>${escXml(it.link)}</guid><pubDate>${it.pubDate}</pubDate><description>${escXml(it.desc)}</description></item>`
  ),
  '  </channel>',
  '</rss>',
  '',
].join('\n');
fs.writeFileSync(path.join(DIST, 'rss.xml'), rssXml, 'utf8');
console.log(`[build] rss.xml generated with ${rssItems.length} feed items.`);

// 4. Build Pagefind search index (excluding nav/footer/disclosure noise)
try {
  execSync(`npx pagefind --site "${DIST}" --exclude-selectors ".ty-header,.ty-footer,.ty-affiliate-disclosure"`, {
    stdio: 'inherit',
  });
  console.log('[build] Pagefind search index ready.');
} catch (err) {
  console.warn('[build] Pagefind indexing failed:', err.message);
}
