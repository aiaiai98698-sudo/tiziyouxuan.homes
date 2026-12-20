import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ownership = [
  ['梯子优选', '/'],
  ['机场横评', '/comparisons/'],
  ['性价比机场', '/comparisons/value/'],
  ['25元机场对比', '/comparisons/monthly-25/'],
  ['同流量机场比较', '/comparisons/same-quota/'],
  ['机场套餐升级', '/upgrades/'],
  ['套餐升档计算器', '/tools/upgrade-calculator/'],
  ['额外流量价值计算', '/tools/extra-traffic/'],
  ['机场套餐比较工具', '/tools/compare/'],
  ['机场平替', '/comparisons/alternatives/'],
  ['光速云评测', '/brands/guangsuyun/'],
];

const seenKw = new Set();
for (const [kw, url] of ownership) {
  assert.ok(!seenKw.has(kw), `Duplicate keyword owner: ${kw}`);
  seenKw.add(kw);
  const mdPath = url === '/' ? 'docs/index.md' : path.join('docs', url, 'index.md');
  assert.ok(fs.existsSync(mdPath), `Owner page missing for ${kw}: ${mdPath}`);
}
console.log(`[audit:intent] PASS — ${ownership.length} core keyword owners verified, 0 conflicts.`);
