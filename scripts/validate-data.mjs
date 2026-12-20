import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const audit = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/import-audit.json'), 'utf8'));
const failed = Object.entries(audit.benchmarks).filter(([, ok]) => !ok);

if (failed.length > 0) {
  console.error('[data:validate] FAILED benchmarks:', failed);
  process.exit(1);
}

// Verify zero machine-local paths in data/
const FORBIDDEN_PREFIX = '/' + 'Users' + '/';
for (const fn of fs.readdirSync(path.join(ROOT, 'data'))) {
  const txt = fs.readFileSync(path.join(ROOT, 'data', fn), 'utf8');
  if (txt.includes(FORBIDDEN_PREFIX)) {
    console.error(`[data:validate] Machine-local path leaked into data/${fn}`);
    process.exit(1);
  }
}

console.log(`[data:validate] PASS — all ${Object.keys(audit.benchmarks).length} benchmarks verified, 0 local paths leaked.`);
