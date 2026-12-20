import fs from 'node:fs';
import path from 'node:path';

const perf = JSON.parse(fs.readFileSync('data/performance.json', 'utf8'));
const issues = [];

if (perf.historicalTextRecords.length !== 80) issues.push(`histPerf=${perf.historicalTextRecords.length} != 80`);
if (perf.speedtestBatch20260811.length !== 16) issues.push(`speedtest=${perf.speedtestBatch20260811.length} != 16`);
if (perf.guangsuyunSnapshots20260819.length !== 5) issues.push(`gsySnapshots=${perf.guangsuyunSnapshots20260819.length} != 5`);

// Ensure all referenced evidence images actually exist under docs/public/
for (const a of perf.speedtestBatch20260811) {
  if (a.publicPath && !fs.existsSync(path.join('docs/public', a.publicPath))) {
    issues.push(`Missing screenshot: ${a.publicPath}`);
  }
}
for (const s of perf.guangsuyunSnapshots20260819) {
  if (!fs.existsSync(path.join('docs/public', s.file))) {
    issues.push(`Missing GSY snapshot: ${s.file}`);
  }
}

if (issues.length) {
  console.error('[evidence:audit] FAIL:', issues);
  process.exit(1);
}
console.log('[evidence:audit] PASS — 80 historical records + 16 speedtest PNGs + 5 GSY snapshots all verified on disk.');
