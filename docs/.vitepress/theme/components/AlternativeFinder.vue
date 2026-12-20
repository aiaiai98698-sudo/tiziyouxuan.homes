<template>
  <div class="ty-panel">
    <h3 style="margin:0 0 14px;color:#082D38;font-size:18px;">替代方案筛选器（严格遵守硬性条件，不自动放宽）</h3>

    <div class="ty-grid-3" style="margin-bottom:18px;">
      <div>
        <label class="ty-form-label" for="af-budget">最高预算 (元)</label>
        <input id="af-budget" v-model.number="maxPrice" type="number" min="1" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="af-quota">最低标称流量 (GB)</label>
        <input id="af-quota" v-model.number="minQuota" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="af-cycle">付款周期</label>
        <select id="af-cycle" v-model="cycle" class="ty-input">
          <option value="月付">仅限月付</option>
          <option value="年付">仅限年付</option>
          <option value="一次性付费">仅限一次性付费</option>
          <option value="ALL">不限周期（谨慎跨周期对比）</option>
        </select>
      </div>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:16px;margin-bottom:18px;font-size:14px;">
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
        <input v-model="requireClash" type="checkbox" />
        品牌资料需提及 Clash
      </label>
      <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
        <input v-model="excludeCustom" type="checkbox" />
        排除定制 / 限时 / 活动套餐
      </label>
    </div>

    <div style="font-size:13px;color:#56666E;margin-bottom:12px;">
      已排除 4 家历史档案品牌。严格匹配结果：<strong>{{ matches.length }}</strong> 条候选记录。
    </div>

    <div v-if="matches.length === 0" class="ty-answer-box" style="margin:0;">
      在当前硬性条件下没有找到完全匹配的候选套餐。系统不会自动放宽您的预算、流量或周期条件；请手动调整条件后重试。
    </div>

    <div v-else class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>品牌 / 套餐</th>
            <th>周期与金额</th>
            <th>标称流量</th>
            <th>标称元/GB</th>
            <th>分类与状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in matches" :key="p.planId">
            <td>
              <a :href="`/brands/${p.brandId}/`" style="font-weight:700;color:#082D38;text-decoration:none;">
                {{ p.brandName }}
              </a>
              <div style="font-size:12px;color:#56666E;">{{ p.planName }}</div>
            </td>
            <td class="ty-num">¥{{ p.priceAmount }} / {{ p.billingCycle }}</td>
            <td class="ty-num">{{ p.quotaRaw }}（{{ p.resetRaw }}）</td>
            <td class="ty-num">{{ p.nominalPricePerGb !== null ? `¥${p.nominalPricePerGb.toFixed(4)}` : '待核实' }}</td>
            <td>
              <EvidenceBadge :status="p.planType === 'regular' ? 'user_supplied' : 'unknown'" :label="planTypeLabel(p.planType)" />
            </td>
            <td>
              <a :href="`/tools/compare/?plans=guangsuyun-p01,${p.planId}&diff=1`" style="color:#08796E;font-weight:600;font-size:13px;">
                对比差异 →
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { PLANS, getBrandById } from '../utils/data';

const maxPrice = ref(25);
const minQuota = ref(150);
const cycle = ref('月付');
const requireClash = ref(false);
const excludeCustom = ref(true);

function planTypeLabel(t: string): string {
  return (
    {
      regular: '常规资料',
      custom: '定制服务',
      limited: '限时/活动',
      free: '免费档位',
      onetime: '一次性总量',
      historical: '历史档案',
    }[t] || '待核实'
  );
}

const matches = computed(() =>
  PLANS.filter((p) => {
    if (p.isHistoricalBrand) return false;
    if (p.priceAmount === null || p.priceAmount > maxPrice.value) return false;
    if (p.quotaGb === null || p.quotaGb < minQuota.value) return false;
    if (cycle.value !== 'ALL' && p.billingCycle !== cycle.value) return false;
    if (excludeCustom.value && (p.planType === 'custom' || p.planType === 'limited')) return false;
    if (requireClash.value) {
      const b = getBrandById(p.brandId);
      if (!b || !b.clients.some((c) => c.toLowerCase().includes('clash'))) return false;
    }
    return true;
  }).sort((a, b) => (a.priceAmount ?? 9999) - (b.priceAmount ?? 9999) || (b.quotaGb ?? 0) - (a.quotaGb ?? 0))
);
</script>
