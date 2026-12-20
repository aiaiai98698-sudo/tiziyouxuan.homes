import fs from 'node:fs';
const audit = JSON.parse(fs.readFileSync('data/import-audit.json', 'utf8'));
console.log('[data:diff] Snapshot date:', audit.updatedAt, '| brands:', audit.counts.brands, '| plans:', audit.counts.plans);
