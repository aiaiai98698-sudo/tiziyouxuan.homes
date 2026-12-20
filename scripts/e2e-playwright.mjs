import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

// Uses an ephemeral TCP port (0) to avoid port collisions with local preview servers.
const DIST = path.join(process.cwd(), 'docs/.vitepress/dist');
let playwright;
try {
  playwright = await import('playwright');
} catch {
  console.log('[test:e2e] SKIPPED — playwright package is not installed in this environment.');
  process.exit(0);
}

const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let fp = path.join(DIST, urlPath);
  if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  if (!fs.existsSync(fp)) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end(fs.readFileSync(path.join(DIST, '404.html')));
    return;
  }
  const ext = path.extname(fp);
  res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const baseUrl = `http://127.0.0.1:${port}`;
fs.mkdirSync('reports/screenshots', { recursive: true });

const browser = await playwright.chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });

await page.goto(baseUrl + '/', { waitUntil: 'networkidle' });
await page.screenshot({ path: 'reports/screenshots/home-desktop.png', fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: 'reports/screenshots/home-mobile.png', fullPage: true });
await browser.close();
server.close();

if (consoleErrors.length) {
  console.error('[test:e2e] Console errors:', consoleErrors);
  process.exit(1);
}
console.log('[test:e2e] PASS — desktop & mobile screenshots captured.');
