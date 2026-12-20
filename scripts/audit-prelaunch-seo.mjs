#!/usr/bin/env node
/**
 * V6.0 Pre-launch SEO/GEO/AEO automated gate validator (read-only on site source).
 * Checks dist/ across Tracks A (content), B (technical SEO/Schema/URL), C (links/assets), D (deploy/platform readiness).
 * Dynamically adapts to process.env.INDEXABLE !== 'false' (default true per site-launch-defaults).
 * Returns non-zero exit code on any S/A blocking failure.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'docs/.vitepress/dist');
const REPORTS = path.join(ROOT, 'reports');
const SITE_URL = 'https://tiziyouxuan.homes';
const INDEXABLE = process.env.INDEXABLE !== 'false';

fs.mkdirSync(REPORTS, { recursive: true });

if (!fs.existsSync(DIST)) {
  console.error('[audit:prelaunch] dist/ missing — run npm run build first.');
  process.exit(1);
}

function walkHtml(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, out);
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walkHtml(DIST).sort();
const sitemapPath = path.join(DIST, 'sitemap.xml');
const rssPath = path.join(DIST, 'rss.xml');
const robotsPath = path.join(DIST, 'robots.txt');
const headersPath = path.join(DIST, '_headers');
const htaccessPath = path.join(DIST, '.htaccess');
const pfEntryPath = path.join(DIST, 'pagefind/pagefind-entry.json');

const blockers = [];
const warnings = [];
const urlResults = [];

// Core artifact checks
for (const [label, fp] of [
  ['robots.txt', robotsPath],
  ['sitemap.xml', sitemapPath],
  ['rss.xml', rssPath],
  ['_headers', headersPath],
  ['.htaccess', htaccessPath],
  ['pagefind-entry.json', pfEntryPath],
]) {
  if (!fs.existsSync(fp)) blockers.push(`Missing core artifact: ${label}`);
}

const robotsTxt = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : '';
if (INDEXABLE) {
  if (!robotsTxt.includes('Allow: /') || !robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
    blockers.push('robots.txt invalid for INDEXABLE=true');
  }
} else if (!robotsTxt.includes('Disallow: /')) {
  blockers.push('robots.txt invalid for INDEXABLE=false');
}

if (fs.existsSync(headersPath)) {
  const hdr = fs.readFileSync(headersPath, 'utf8');
  if (/X-Robots-Tag:\s*noindex/i.test(hdr)) {
    blockers.push('_headers must not emit X-Robots-Tag: noindex');
  }
}

const sitemapRaw = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const sitemapUrls = new Set([...sitemapRaw.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
const lastmods = [...sitemapRaw.matchAll(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)].map((m) => m[1]);
if (sitemapUrls.size !== lastmods.length || sitemapUrls.size === 0) {
  blockers.push(`sitemap.xml loc/lastmod mismatch: locs=${sitemapUrls.size}, lastmods=${lastmods.length}`);
}

let faqTotal = 0;
let faqErrors = 0;
let totalHan = 0;
let dupH2Count = 0;
let unparsedStars = 0;
let missingWidthHeight = 0;
let canonicalErrors = 0;
let robotsErrors = 0;
let affiliateErrors = 0;
let brokenLinks = 0;

for (const fp of htmlFiles) {
  const rel = path.relative(DIST, fp).replace(/\\/g, '/');
  const urlPath = rel === 'index.html' ? '/' : rel === '404.html' ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
  const absUrl = `${SITE_URL}${urlPath}`;
  const html = fs.readFileSync(fp, 'utf8');

  const isNoindexExpected = !INDEXABLE || rel === '404.html' || rel.startsWith('tools/shortlist/');
  const robotsMeta = (html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const expectedRobots = isNoindexExpected ? 'noindex,nofollow' : 'index,follow';
  if (robotsMeta !== expectedRobots) {
    robotsErrors++;
    blockers.push(`robots mismatch on ${rel}: got "${robotsMeta}", expected "${expectedRobots}"`);
  }

  const canonicals = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)].map((m) => m[1]);
  if (canonicals.length !== 1 || canonicals[0] !== absUrl) {
    canonicalErrors++;
    blockers.push(`canonical mismatch on ${rel}: ${JSON.stringify(canonicals)} vs ${absUrl}`);
  }

  const mainMatch =
    html.match(/<article[^>]*class="vp-doc"[^>]*>([\s\S]*?)<\/article>/i) ||
    html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const bodyHtml = mainMatch ? mainMatch[1] : '';
  const bodyText = bodyHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  const hanCount = (bodyText.match(/[\u4e00-\u9fff]/g) || []).length;
  totalHan += hanCount;

  if (bodyText.includes('**')) {
    unparsedStars++;
    blockers.push(`unparsed ** on ${rel}`);
  }

  const h2s = [...bodyHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  if (new Set(h2s).size !== h2s.length) {
    dupH2Count++;
    blockers.push(`duplicate <h2> on ${rel}`);
  }

  for (const im of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\bwidth=/i.test(im[0]) || !/\bheight=/i.test(im[0])) {
      missingWidthHeight++;
      blockers.push(`<img> missing width/height on ${rel}`);
    }
  }

  for (const am of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = am[1];
    const href = (attrs.match(/\bhref="([^"]*)"/i)?.[1] || '').trim();
    if (/gsyvipaff\.com/i.test(href)) {
      if (href !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
        affiliateErrors++;
        blockers.push(`affiliate URL altered on ${rel}: ${href}`);
      }
      if (!/sponsored/i.test(attrs) || !/nofollow/i.test(attrs) || !/noopener/i.test(attrs)) {
        affiliateErrors++;
        blockers.push(`affiliate rel missing on ${rel}`);
      }
    } else if (href.startsWith('/') && !href.startsWith('//')) {
      const clean = href.split(/[?#]/)[0];
      if (clean.startsWith('/assets/') || clean.startsWith('/pagefind/') || clean === '/') continue;
      if (!fs.existsSync(path.join(DIST, clean)) && !fs.existsSync(path.join(DIST, clean, 'index.html'))) {
        brokenLinks++;
        blockers.push(`broken link on ${rel}: ${clean}`);
      }
    }
  }

  for (const lm of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const json = JSON.parse(lm[1]);
      for (const node of json['@graph'] || [json]) {
        if (node['@type'] === 'FAQPage') {
          for (const q of node.mainEntity || []) {
            faqTotal++;
            if (!html.includes(q.name) && !html.includes(q.name.replace(/&/g, '&amp;'))) {
              faqErrors++;
              blockers.push(`FAQ mismatch on ${rel}: ${q.name}`);
            }
          }
        }
      }
    } catch (e) {
      blockers.push(`invalid JSON-LD on ${rel}: ${e.message}`);
    }
  }

  const descLen = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '').length;
  if (descLen > 120) warnings.push(`description >120 chars on ${rel} (${descLen})`);

  urlResults.push({
    url: absUrl,
    rel,
    robots: robotsMeta,
    canonicalOk: canonicals.length === 1 && canonicals[0] === absUrl,
    inSitemap: sitemapUrls.has(absUrl),
    hanCount,
    h2Count: h2s.length,
    descLen,
  });
}

const pfMeta = fs.existsSync(pfEntryPath) ? JSON.parse(fs.readFileSync(pfEntryPath, 'utf8')) : null;
const pfPages = pfMeta?.languages?.['zh-cn']?.page_count ?? 0;

const validation = {
  checkedAt: new Date().toISOString().slice(0, 10),
  indexableMode: INDEXABLE,
  siteUrl: SITE_URL,
  tracks: {
    trackA_content: { status: unparsedStars === 0 && dupH2Count === 0 ? 'PASS' : 'FAIL', totalHtml: htmlFiles.length, totalHan, unparsedStars, dupH2Count },
    trackB_technicalSeo: { status: canonicalErrors === 0 && robotsErrors === 0 && faqErrors === 0 ? 'PASS' : 'FAIL', sitemapUrls: sitemapUrls.size, faqTotal, faqErrors, canonicalErrors, robotsErrors },
    trackC_linksAndAssets: { status: brokenLinks === 0 && missingWidthHeight === 0 && affiliateErrors === 0 ? 'PASS' : 'FAIL', brokenLinks, missingWidthHeight, affiliateErrors },
    trackD_deployReadiness: {
      status: blockers.length === 0 ? 'PASS' : 'FAIL',
      hasNodeVersion: fs.existsSync(path.join(ROOT, '.node-version')),
      hasHeaders: fs.existsSync(headersPath),
      hasHtaccess: fs.existsSync(htaccessPath),
      hasRss: fs.existsSync(rssPath),
      pagefindZhCnPages: pfPages,
    },
  },
  blockerCount: blockers.length,
  warningCount: warnings.length,
  blockers,
  warnings,
  urls: urlResults,
};

fs.writeFileSync(path.join(REPORTS, 'prelaunch-seo-validation.json'), JSON.stringify(validation, null, 2) + '\n', 'utf8');

if (blockers.length > 0) {
  console.error(`[audit:prelaunch] FAIL (${blockers.length} blockers):`, blockers.slice(0, 15));
  process.exit(1);
}
console.log(
  `[audit:prelaunch] PASS — INDEXABLE=${INDEXABLE} | ${htmlFiles.length} HTML | ${sitemapUrls.size} sitemap | ${faqTotal} FAQs | ${pfPages} Pagefind pages | ${totalHan} total Han chars | 0 blockers | ${warnings.length} warnings.`
);
