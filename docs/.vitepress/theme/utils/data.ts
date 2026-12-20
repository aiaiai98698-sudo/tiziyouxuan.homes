import brandsData from '../../../../data/brands.json';
import plansData from '../../../../data/plans.json';
import groupsData from '../../../../data/comparison-groups.json';
import perfData from '../../../../data/performance.json';
import clientsData from '../../../../data/clients.json';
import aiToolsData from '../../../../data/ai-tools.json';
import freeResourcesData from '../../../../data/free-resources.json';
import shortDramaData from '../../../../data/short-drama.json';
import affiliateData from '../../../../data/affiliate-links.json';
import gsySpecialtyData from '../../../../data/guangsuyun-specialty.json';
import importAuditData from '../../../../data/import-audit.json';
import faqsData from '../../../../data/faqs-brands.json';
import planHintsData from '../../../../data/plan-hints.json';
import type { BrandRecord, ComparisonRow, PlanRecord } from './types';

export const BRANDS = brandsData.brands as BrandRecord[];
export const PLANS = plansData.plans as PlanRecord[];
export const COMPARISON_GROUPS = groupsData;
export const PERFORMANCE = perfData;
export const CLIENTS = clientsData.clients;
export const AI_TOOLS = aiToolsData.tools;
export const FREE_RESOURCES = freeResourcesData.resources;
export const SHORT_DRAMA = shortDramaData;
export const AFFILIATE_CONFIG = affiliateData;
export const GSY_SPECIALTY = gsySpecialtyData;
export const IMPORT_AUDIT = importAuditData;
export const BRAND_FAQS = faqsData.faqs;
export const PLAN_HINTS = planHintsData.hints;

export function getPlanHint(brandId: string) {
  return PLAN_HINTS.find((h) => h.brandId === brandId) || null;
}

export function getPreviewPath(origPath: string | null | undefined): string | null {
  if (!origPath) return null;
  const m = origPath.match(/\/([^/]+)\.(png|jpg|jpeg)$/i);
  return m ? `/evidence/previews/${m[1]}.jpg` : origPath;
}

export const ACTIVE_BRANDS = BRANDS.filter((b) => !b.isHistorical);
export const COMMERCIAL_BRANDS = BRANDS.filter((b) => b.isCommercialRecommended);
export const HISTORICAL_BRANDS = BRANDS.filter((b) => b.isHistorical);

export function getBrandById(brandId: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.brandId === brandId);
}

export function getPlanById(planId: string): PlanRecord | undefined {
  return PLANS.find((p) => p.planId === planId);
}

export function getPlansByBrand(brandId: string): PlanRecord[] {
  return PLANS.filter((p) => p.brandId === brandId);
}

export function getBrandFaqs(brandId: string) {
  return BRAND_FAQS.filter((f) => f.brandId === brandId);
}

export function getBrandHistPerf(brandId: string) {
  return PERFORMANCE.historicalTextRecords.filter((r) => r.brandId === brandId);
}

export function getBrandSpeedtest(brandId: string) {
  return PERFORMANCE.speedtestBatch20260811.find((s) => s.brandId === brandId) || null;
}

export const EVIDENCE_LABELS: Record<string, string> = {
  user_supplied: '资料提供',
  vendor_reported: '官方自述',
  editor_calculated: '编辑复算',
  third_party: '第三方来源',
  historical: '历史档案',
  conflict: '资料冲突',
  unknown: '待核实',
  not_tested: '未实测',
  verified: '已核对',
  measured: '截图快照',
  pending_human_review: '待人工复核',
  pending_verification: '待核实',
  unverified_in_stock: '在售待核实',
  historical_archive: '历史档案',
};

export function labelEvidence(status: string | null | undefined): string {
  if (!status) return '待核实';
  return EVIDENCE_LABELS[status] || status;
}

/**
 * Build honest, dynamic comparison rows for 2..4 plans.
 * Never treats two nulls as "same" — always preserves pending verification!
 */
export function buildComparisonRows(selectedPlans: PlanRecord[]): ComparisonRow[] {
  const brands = selectedPlans.map((p) => getBrandById(p.brandId));

  function makeRow(
    key: string,
    label: string,
    rawValues: (string | null | undefined)[],
    opts?: { note?: string; forcePendingIfNull?: boolean; isCycleSensitive?: boolean }
  ): ComparisonRow {
    const vals = rawValues.map((v) => (v === undefined || v === '' ? null : v));
    const nonNull = vals.filter((v): v is string => v !== null);
    const hasHistorical = selectedPlans.some((p) => p.isHistoricalBrand);
    if (hasHistorical && (key === 'price' || key === 'monthlyEquiv' || key === 'quota')) {
      return {
        key,
        label,
        values: vals,
        status: 'historical',
        statusLabel: '含历史档案',
        note: '包含历史档案记录，不作为当前在售方案直接排名。',
        isDifference: true,
        isPending: true,
      };
    }
    if (nonNull.length === 0) {
      return {
        key,
        label,
        values: vals,
        status: 'insufficient_evidence',
        statusLabel: '证据不足',
        note: opts?.note || '各方案当前资料均为未知，不能视为相同。',
        isDifference: false,
        isPending: true,
      };
    }
    if (nonNull.length < vals.length) {
      return {
        key,
        label,
        values: vals,
        status: 'conditional',
        statusLabel: '部分未知',
        note: opts?.note || '存在缺失字段，需进一步核实后比较。',
        isDifference: true,
        isPending: true,
      };
    }
    const allEqual = nonNull.every((v) => v === nonNull[0]);
    return {
      key,
      label,
      values: vals,
      status: allEqual ? 'same' : 'different',
      statusLabel: allEqual ? '相同' : '存在差异',
      note: opts?.note,
      isDifference: !allEqual,
      isPending: false,
    };
  }

  const sameCycle = selectedPlans.every((p) => p.billingCycle === selectedPlans[0]?.billingCycle);

  return [
    makeRow('brand', '品牌名称', selectedPlans.map((p) => p.brandName)),
    makeRow('plan', '套餐名称', selectedPlans.map((p) => p.planName)),
    makeRow(
      'price',
      '实际付款金额',
      selectedPlans.map((p) => (p.priceAmount !== null ? `¥${p.priceAmount}` : null)),
      { note: sameCycle ? '同付款周期可直接比较标价。' : '不同付款周期，不可直接按标价排高低。' }
    ),
    makeRow('cycle', '付款周期', selectedPlans.map((p) => p.billingCycle)),
    makeRow(
      'monthlyEquiv',
      '折合月均参考价',
      selectedPlans.map((p) =>
        p.billingCycle === '月付' && p.priceAmount !== null
          ? `¥${p.priceAmount}/月`
          : p.monthlyEquivalentPrice !== null
            ? `约 ¥${p.monthlyEquivalentPrice.toFixed(2)}/月（折算）`
            : '一次性无月均概念'
      ),
      { note: '年付/季付折算价并非真实月付门槛，须同时核对首次付款金额。' }
    ),
    makeRow('quota', '标称流量额度', selectedPlans.map((p) => p.quotaRaw || null)),
    makeRow('reset', '流量重置周期', selectedPlans.map((p) => p.resetRaw || null)),
    makeRow(
      'perGb',
      '标称每 GB 费用',
      selectedPlans.map((p) =>
        p.nominalPricePerGb !== null ? `¥${p.nominalPricePerGb.toFixed(4)}/GB` : null
      ),
      { note: '仅按标称额度与单期/总周期计算，不代表实际消耗成本。' }
    ),
    makeRow(
      'multiplier',
      '流量计费倍率',
      selectedPlans.map((p) => (p.multiplier !== null ? `${p.multiplier}×` : null)),
      { note: '倍率未明确核实的套餐，计算时须单独假设或向服务商确认。' }
    ),
    makeRow(
      'device',
      '设备与在线限制',
      selectedPlans.map((p) => p.deviceLimitRaw || null),
      { note: '品牌级描述不一定适用于所有套餐，购买前需逐档确认。' }
    ),
    makeRow(
      'clients',
      '客户端与订阅资料',
      brands.map((b) => (b && b.clients.length ? b.clients.join(' / ') : null))
    ),
    makeRow(
      'routes',
      '线路资料标注',
      brands.map((b) => (b && b.routes.length ? b.routes.join(' / ') : null)),
      { note: '线路名称属于资料标注，不等于独立测得稳定体验。' }
    ),
    makeRow(
      'protocols',
      '协议资料标注',
      brands.map((b) => (b && b.protocols.length ? b.protocols.join(' / ') : null))
    ),
    makeRow(
      'payments',
      '付款方式资料',
      brands.map((b) => (b && b.paymentMethods.length ? b.paymentMethods.join(' / ') : null))
    ),
    makeRow(
      'ai',
      'AI 服务资料',
      brands.map((b) => b?.aiNote || null),
      { note: '平台可用性随账户、地区及节点变化，未独立持续实测。' }
    ),
    makeRow(
      'streaming',
      '流媒体资料',
      brands.map((b) => b?.streamingNote || null)
    ),
    makeRow(
      'speedtest',
      '历史性能证据',
      brands.map((b) => {
        if (!b) return null;
        const parts: string[] = [];
        if (b.hasSpeedtestScreenshot) parts.push('含 2026-08-11 测速快照（待复核）');
        if (b.hasHistoricalTextSpeed) parts.push('含 2026-10-19 非晚高峰文字记录');
        return parts.length ? parts.join('；') : null;
      }),
      { note: '历史单次记录不代表当前全天表现或长期稳定性。' }
    ),
    makeRow(
      'refund',
      '退款政策资料',
      brands.map((b) => b?.refundNote || null),
      { note: '未知退款条件不得推定支持退款。' }
    ),
    makeRow(
      'saleStatus',
      '在售与核验状态',
      selectedPlans.map((p) => labelEvidence(p.saleStatus))
    ),
    makeRow(
      'sourceDate',
      '资料来源文件',
      selectedPlans.map((p) => `${p.sourceFile} (L${p.sourceLine})`)
    ),
  ];
}
