import assert from 'node:assert/strict';
import fs from 'node:fs';

const EXACT_GSY_URL = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y';
const aff = JSON.parse(fs.readFileSync('data/affiliate-links.json', 'utf8'));
const gsy = aff.links.find((l) => l.brandId === 'guangsuyun');

assert.ok(gsy, 'Guangsuyun affiliate entry missing');
assert.equal(gsy.originalUrl, EXACT_GSY_URL, 'Guangsuyun URL must preserve exact Hash/code/case');
assert.ok(gsy.disclosure.includes('推广链接'), 'Disclosure text required');

// Check AffiliateLink.vue enforces rel="nofollow sponsored noopener"
const comp = fs.readFileSync('docs/.vitepress/theme/components/AffiliateLink.vue', 'utf8');
assert.ok(comp.includes('rel="nofollow sponsored noopener"'), 'Missing rel="nofollow sponsored noopener"');
assert.ok(comp.includes('target="_blank"'), 'Missing target="_blank"');

console.log('[audit:affiliate] PASS — exact Guangsuyun URL, rel attributes & disclosure verified.');
