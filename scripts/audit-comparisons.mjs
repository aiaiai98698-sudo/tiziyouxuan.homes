import fs from 'node:fs';
const g = JSON.parse(fs.readFileSync('data/comparison-groups.json', 'utf8'));
if (g.samePriceAll.multiBrandGroupCount !== 17 || g.samePriceActive.multiBrandGroupCount !== 13 || g.samePriceSameQuotaActive.groupCount !== 9) {
  console.error('[comparison:audit] FAIL');
  process.exit(1);
}
console.log('[comparison:audit] PASS — 17 all / 13 active / 9 same-price same-quota verified.');
