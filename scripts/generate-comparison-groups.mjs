import fs from 'node:fs';
const g = JSON.parse(fs.readFileSync('data/comparison-groups.json', 'utf8'));
console.log('[comparison:groups] active multi-brand groups:', g.samePriceActive.multiBrandGroupCount, '| same-price same-quota:', g.samePriceSameQuotaActive.groupCount);
