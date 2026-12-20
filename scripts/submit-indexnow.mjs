import fs from 'node:fs';
import path from 'node:path';

const isDryRun = !process.argv.includes('--submit');
const key = process.env.INDEXNOW_KEY || '';
const smPath = path.join(process.cwd(), 'docs/.vitepress/dist/sitemap.xml');

if (!fs.existsSync(smPath)) {
  console.error('[indexnow] sitemap.xml not found — run npm run build first.');
  process.exit(1);
}

const sm = fs.readFileSync(smPath, 'utf8');
const urls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

console.log(`[indexnow] Mode: ${isDryRun ? 'DRY-RUN (no network calls)' : 'SUBMIT'}`);
console.log(`[indexnow] Prepared ${urls.length} URLs for tiziyouxuan.homes`);
if (isDryRun) {
  console.log('[indexnow] First 5 URLs:', urls.slice(0, 5));
  process.exit(0);
}
if (!key) {
  console.error('[indexnow] INDEXNOW_KEY env var required for --submit.');
  process.exit(1);
}
const resp = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: 'tiziyouxuan.homes',
    key,
    keyLocation: `https://tiziyouxuan.homes/${key}.txt`,
    urlList: urls,
  }),
});
console.log('[indexnow] Response status:', resp.status);
