import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// Pure JS mirror verification matching docs/.vitepress/theme/utils/calculators.ts
const calcTs = fs.readFileSync(path.join(process.cwd(), 'docs/.vitepress/theme/utils/calculators.ts'), 'utf8');
assert.ok(calcTs.includes('min(demand, effectiveCapA)') || calcTs.includes('Math.min(demand, effectiveCapA)'));
assert.ok(calcTs.includes('extraEffectiveGb > 0 ? extraCost / extraEffectiveGb : null'));

// Dynamically import pure logic via Node 24 TypeScript type stripping!
const { calcExtraTraffic, calcUpgrade, calcDowngrade } = await import(
  '../docs/.vitepress/theme/utils/calculators.ts'
);

// Case 06: 168 vs 150 -> +18GB, +12%
const c6 = calcExtraTraffic({ quotaA: 150, quotaB: 168, priceA: 25, priceB: 25, demandGb: 168, multiplier: 1 });
assert.equal(c6.extraNominalGb, 18);
assert.equal(+(c6.extraNominalGb / 150).toFixed(2), 0.12);

// Case 07: demand 80GB -> both satisfy, extra effective 0
const c7 = calcExtraTraffic({ quotaA: 150, quotaB: 168, priceA: 25, priceB: 25, demandGb: 80, multiplier: 1 });
assert.equal(c7.bothSatisfy, true);
assert.equal(c7.extraEffectiveGb, 0);
assert.equal(c7.costPerExtraEffectiveGb, null);

// Case 08: demand 160GB -> A short 10, B satisfies, extra effective 10
const c8 = calcExtraTraffic({ quotaA: 150, quotaB: 168, priceA: 25, priceB: 25, demandGb: 160, multiplier: 1 });
assert.equal(c8.shortfallA, 10);
assert.equal(c8.shortfallB, 0);
assert.equal(c8.extraEffectiveGb, 10);

// Case 09: demand 200GB -> A short 50, B short 32, neither satisfies
const c9 = calcExtraTraffic({ quotaA: 150, quotaB: 168, priceA: 25, priceB: 25, demandGb: 200, multiplier: 1 });
assert.equal(c9.shortfallA, 50);
assert.equal(c9.shortfallB, 32);
assert.equal(c9.neitherSatisfies, true);

// Case 10: 25/150 -> 45/300 at demand 160 -> +20元, +10GB effective, 2元/GB
const c10 = calcUpgrade({ currentPrice: 25, currentQuotaGb: 150, targetPrice: 45, targetQuotaGb: 300, demandGb: 160, multiplier: 1 });
assert.equal(c10.monthlyExtraCost, 20);
assert.equal(c10.extraNominalGb, 150);
assert.equal(c10.extraEffectiveGb, 10);
assert.equal(c10.costPerExtraEffectiveGb, 2);

// Case 11: demand 140GB -> current satisfies, no capacity gain
const c11 = calcUpgrade({ currentPrice: 25, currentQuotaGb: 150, targetPrice: 45, targetQuotaGb: 300, demandGb: 140, multiplier: 1 });
assert.equal(c11.currentSatisfies, true);
assert.equal(c11.extraEffectiveGb, 0);

// Downgrade test: 3 months -> sample warning & null P90/P95
const dg = calcDowngrade({ monthlyUsages: [80, 100, 160], currentPrice: 45, currentQuotaGb: 300, lowerPrice: 25, lowerQuotaGb: 150, safetyMarginPct: 0 });
assert.equal(dg.shortfallMonths, 1);
assert.equal(dg.coveredMonths, 2);
assert.equal(dg.p90Usage, null);
assert.ok(dg.sampleWarning);

// Check annual equiv & 147 one-time data classification
const plans = JSON.parse(fs.readFileSync('data/plans.json', 'utf8')).plans;
const gsy147 = plans.find((p) => p.brandId === 'guangsuyun' && p.priceAmount === 147);
assert.ok(gsy147 && gsy147.billingCycle === '一次性付费' && !gsy147.isMonthlyReset, '147 plan must be one-time total');
const gsy99 = plans.find((p) => p.brandId === 'guangsuyun' && p.priceAmount === 99);
assert.ok(gsy99 && gsy99.billingCycle === '年付' && gsy99.monthlyEquivalentPrice === 8.25, '99 plan must be annual');

// Check 25元 monthly exact 7 raw (6 active + 1 historical edgenova)
const m25 = plans.filter((p) => p.billingCycle === '月付' && p.priceAmount === 25);
assert.equal(m25.length, 7);
assert.equal(m25.filter((p) => !p.isHistoricalBrand).length, 6);
assert.equal(m25.filter((p) => p.isHistoricalBrand && p.brandId === 'edgenova').length, 1);

console.log('[calculator:test] PASS — all calculator & domain edge-case assertions succeeded.');
