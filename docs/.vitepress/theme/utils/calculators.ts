/**
 * Pure calculation functions for tiziyouxuan.homes.
 * Every formula avoids division by zero, treats null/unknown as unknown (never 0),
 * and separates nominal capacity from effective satisfied demand.
 */

export interface ExtraTrafficInput {
  quotaA: number; // GB
  quotaB: number; // GB
  priceA: number; // CNY per billing unit
  priceB: number; // CNY per billing unit
  demandGb: number; // expected actual monthly usage GB
  multiplier?: number | null; // default 1 when explicitly assumed
}

export interface ExtraTrafficResult {
  multiplierUsed: number;
  effectiveCapA: number;
  effectiveCapB: number;
  satisfiedA: number;
  satisfiedB: number;
  shortfallA: number;
  shortfallB: number;
  unusedA: number;
  unusedB: number;
  extraNominalGb: number;
  extraEffectiveGb: number;
  extraCost: number;
  costPerExtraEffectiveGb: number | null; // null when extraEffectiveGb <= 0
  bothSatisfy: boolean;
  neitherSatisfies: boolean;
  verdict: string;
  formulaNote: string;
}

export function calcExtraTraffic(input: ExtraTrafficInput): ExtraTrafficResult {
  const mult = input.multiplier && input.multiplier > 0 ? input.multiplier : 1;
  const demand = Math.max(0, Number.isFinite(input.demandGb) ? input.demandGb : 0);
  const qA = Math.max(0, Number.isFinite(input.quotaA) ? input.quotaA : 0);
  const qB = Math.max(0, Number.isFinite(input.quotaB) ? input.quotaB : 0);
  const pA = Math.max(0, Number.isFinite(input.priceA) ? input.priceA : 0);
  const pB = Math.max(0, Number.isFinite(input.priceB) ? input.priceB : 0);

  const effectiveCapA = qA / mult;
  const effectiveCapB = qB / mult;

  const satisfiedA = Math.min(demand, effectiveCapA);
  const satisfiedB = Math.min(demand, effectiveCapB);
  const shortfallA = Math.max(demand - effectiveCapA, 0);
  const shortfallB = Math.max(demand - effectiveCapB, 0);
  const unusedA = Math.max(effectiveCapA - demand, 0);
  const unusedB = Math.max(effectiveCapB - demand, 0);

  const extraNominalGb = qB - qA;
  const extraEffectiveGb = satisfiedB - satisfiedA;
  const extraCost = pB - pA;
  const costPerExtraEffectiveGb = extraEffectiveGb > 0 ? extraCost / extraEffectiveGb : null;

  const bothSatisfy = shortfallA === 0 && shortfallB === 0;
  const neitherSatisfies = shortfallA > 0 && shortfallB > 0;

  let verdict = '';
  if (extraEffectiveGb === 0) {
    if (bothSatisfy) {
      verdict = '当前使用需求下，两款方案均已满足，没有新增容量收益。';
    } else if (neitherSatisfies) {
      verdict = '当前使用需求下，两款方案均无法完全满足，且没有新增容量收益。';
    } else {
      verdict = '当前使用需求下，额外流量未产生新增有效满足量。';
    }
  } else if (extraEffectiveGb > 0) {
    if (shortfallA > 0 && shortfallB === 0) {
      verdict = `方案 B 可覆盖方案 A 的 ${round2(shortfallA)}GB 缺口，新增实际满足量 ${round2(extraEffectiveGb)}GB。`;
    } else if (neitherSatisfies) {
      verdict = `两款方案均无法完全满足 ${round2(demand)}GB 需求（A 缺 ${round2(shortfallA)}GB，B 缺 ${round2(shortfallB)}GB），但 B 多满足 ${round2(extraEffectiveGb)}GB。`;
    } else {
      verdict = `方案 B 新增实际满足量 ${round2(extraEffectiveGb)}GB。`;
    }
  } else {
    verdict = `方案 A 比方案 B 多满足 ${round2(Math.abs(extraEffectiveGb))}GB 实际需求。`;
  }

  return {
    multiplierUsed: mult,
    effectiveCapA: round4(effectiveCapA),
    effectiveCapB: round4(effectiveCapB),
    satisfiedA: round4(satisfiedA),
    satisfiedB: round4(satisfiedB),
    shortfallA: round4(shortfallA),
    shortfallB: round4(shortfallB),
    unusedA: round4(unusedA),
    unusedB: round4(unusedB),
    extraNominalGb: round4(extraNominalGb),
    extraEffectiveGb: round4(extraEffectiveGb),
    extraCost: round4(extraCost),
    costPerExtraEffectiveGb: costPerExtraEffectiveGb !== null ? round4(costPerExtraEffectiveGb) : null,
    bothSatisfy,
    neitherSatisfies,
    verdict,
    formulaNote: `可满足实际流量 = 标称流量 ÷ 倍率(${mult}×)；实际满足量 = min(需求, 可满足实际流量)；流量缺口 = max(需求 - 可满足实际流量, 0)。`,
  };
}

export interface UpgradeInput {
  currentPrice: number;
  currentQuotaGb: number;
  targetPrice: number;
  targetQuotaGb: number;
  demandGb: number;
  multiplier?: number | null;
  currentCycleMonths?: number;
  targetCycleMonths?: number;
}

export interface UpgradeResult {
  monthlyExtraCost: number;
  yearlyExtraCost: number;
  extraNominalGb: number;
  extraEffectiveGb: number;
  costPerExtraNominalGb: number | null;
  costPerExtraEffectiveGb: number | null;
  remainingAfterUpgrade: number;
  shortfallAfterUpgrade: number;
  currentSatisfies: boolean;
  targetSatisfies: boolean;
  verdict: string;
}

export function calcUpgrade(input: UpgradeInput): UpgradeResult {
  const res = calcExtraTraffic({
    quotaA: input.currentQuotaGb,
    quotaB: input.targetQuotaGb,
    priceA: input.currentPrice,
    priceB: input.targetPrice,
    demandGb: input.demandGb,
    multiplier: input.multiplier,
  });
  const monthlyExtraCost = input.targetPrice - input.currentPrice;
  const yearlyExtraCost = monthlyExtraCost * 12;
  const extraNominalGb = input.targetQuotaGb - input.currentQuotaGb;
  const costPerExtraNominalGb = extraNominalGb > 0 ? monthlyExtraCost / extraNominalGb : null;

  let verdict = '';
  if (res.shortfallA === 0) {
    verdict = `现有套餐已覆盖 ${round2(input.demandGb)}GB 需求，升档没有新增容量收益；若无其他已核实权益需求，不建议仅为流量升档。`;
  } else if (res.extraEffectiveGb > 0 && res.shortfallB === 0) {
    verdict = `升档后新增实际满足量 ${round2(res.extraEffectiveGb)}GB，每新增 1GB 实际满足量约 ¥${round4(res.costPerExtraEffectiveGb ?? 0)}。`;
  } else if (res.extraEffectiveGb > 0 && res.shortfallB > 0) {
    verdict = `升档后可多满足 ${round2(res.extraEffectiveGb)}GB，但仍缺 ${round2(res.shortfallB)}GB，未能完全覆盖需求。`;
  } else {
    verdict = '目标套餐未带来更多有效流量，请核对额度与计费倍率。';
  }

  return {
    monthlyExtraCost: round4(monthlyExtraCost),
    yearlyExtraCost: round4(yearlyExtraCost),
    extraNominalGb: round4(extraNominalGb),
    extraEffectiveGb: res.extraEffectiveGb,
    costPerExtraNominalGb: costPerExtraNominalGb !== null ? round4(costPerExtraNominalGb) : null,
    costPerExtraEffectiveGb: res.costPerExtraEffectiveGb,
    remainingAfterUpgrade: res.unusedB,
    shortfallAfterUpgrade: res.shortfallB,
    currentSatisfies: res.shortfallA === 0,
    targetSatisfies: res.shortfallB === 0,
    verdict,
  };
}

export interface DowngradeInput {
  monthlyUsages: number[];
  currentPrice: number;
  currentQuotaGb: number;
  lowerPrice: number;
  lowerQuotaGb: number;
  safetyMarginPct?: number; // user-chosen safety buffer, e.g. 10 for +10%
}

export interface DowngradeResult {
  sampleCount: number;
  avgUsage: number | null;
  medianUsage: number | null;
  maxUsage: number | null;
  p90Usage: number | null;
  p95Usage: number | null;
  currentUtilizationPct: number | null;
  effectiveLowerThreshold: number;
  coveredMonths: number;
  shortfallMonths: number;
  monthlySavings: number;
  yearlySavings: number;
  sampleWarning: string | null;
  verdict: string;
}

export function percentile(sorted: number[], p: number): number | null {
  if (sorted.length === 0) return null;
  const idx = (p / 100) * (sorted.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo];
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (idx - lo);
}

export function calcDowngrade(input: DowngradeInput): DowngradeResult {
  const valid = input.monthlyUsages
    .map((x) => Number(x))
    .filter((x) => Number.isFinite(x) && x >= 0);
  const n = valid.length;
  const sorted = [...valid].sort((a, b) => a - b);
  const avg = n > 0 ? valid.reduce((a, b) => a + b, 0) / n : null;
  const med = percentile(sorted, 50);
  const max = n > 0 ? sorted[n - 1] : null;
  // Only output P90/P95 when sample size >= 6 to avoid misleading precision
  const p90 = n >= 6 ? percentile(sorted, 90) : null;
  const p95 = n >= 6 ? percentile(sorted, 95) : null;
  const margin = Math.max(0, input.safetyMarginPct ?? 0);
  const effectiveLowerThreshold = input.lowerQuotaGb / (1 + margin / 100);

  let coveredMonths = 0;
  let shortfallMonths = 0;
  for (const u of valid) {
    if (u <= effectiveLowerThreshold) coveredMonths++;
    else shortfallMonths++;
  }

  const monthlySavings = Math.max(0, input.currentPrice - input.lowerPrice);
  const yearlySavings = monthlySavings * 12;
  const currentUtilizationPct =
    avg !== null && input.currentQuotaGb > 0 ? (avg / input.currentQuotaGb) * 100 : null;

  const sampleWarning =
    n < 6
      ? `当前仅输入 ${n} 个月样本，统计局限较大，未输出 P90/P95 分位数；不可将少量历史月份直接视为未来稳定需求。`
      : null;

  let verdict = '';
  if (n === 0) {
    verdict = '请至少输入 1 个月的实际流量记录。';
  } else if (shortfallMonths === 0) {
    verdict = `在所填 ${n} 个月记录（含 ${margin}% 安全余量）内，低档套餐可全部覆盖，理论月省 ¥${round2(monthlySavings)}。降档前仍需核实设备数、年付锁定及退款限制。`;
  } else {
    verdict = `按逐月独立重置计算，低档套餐在 ${shortfallMonths} / ${n} 个月中会出现流量不足（含 ${margin}% 安全余量），不可仅凭月均值决定降档。`;
  }

  return {
    sampleCount: n,
    avgUsage: avg !== null ? round2(avg) : null,
    medianUsage: med !== null ? round2(med) : null,
    maxUsage: max !== null ? round2(max) : null,
    p90Usage: p90 !== null ? round2(p90) : null,
    p95Usage: p95 !== null ? round2(p95) : null,
    currentUtilizationPct: currentUtilizationPct !== null ? round2(currentUtilizationPct) : null,
    effectiveLowerThreshold: round2(effectiveLowerThreshold),
    coveredMonths,
    shortfallMonths,
    monthlySavings: round2(monthlySavings),
    yearlySavings: round2(yearlySavings),
    sampleWarning,
    verdict,
  };
}

export function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

export function round4(v: number): number {
  return Math.round(v * 10000) / 10000;
}

export function formatMoney(v: number | null | undefined, digits = 2): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '待核实';
  return `¥${v.toFixed(digits).replace(/\.00$/, '')}`;
}

export function formatDateYMD(raw: string | null | undefined): string {
  if (!raw) return '未记录';
  const m = String(raw).match(/(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : String(raw);
}
