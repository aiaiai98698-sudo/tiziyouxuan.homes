<template>
  <div class="ty-selector-bar-wrap">
    <div class="ty-selector-bar">
      <label class="ty-plan-select-box" aria-label="选择左侧套餐">
        <span class="ty-dot-square" aria-hidden="true"></span>
        <select v-model="leftId">
          <option v-for="p in selectablePlans" :key="p.planId" :value="p.planId">
            {{ p.brandName }} · {{ cleanPlanName(p.planName, p.brandName) }}（¥{{ p.priceAmount }} / {{ p.quotaRaw }} · {{ p.billingCycle }}）
          </option>
        </select>
      </label>

      <button
        type="button"
        class="ty-swap-btn"
        title="交换两侧套餐"
        aria-label="交换两侧套餐"
        @click="swap"
      >
        ⇄
      </button>

      <label class="ty-plan-select-box" aria-label="选择右侧套餐">
        <span class="ty-dot-circle" aria-hidden="true"></span>
        <select v-model="rightId">
          <option v-for="p in selectablePlans" :key="p.planId" :value="p.planId">
            {{ p.brandName }} · {{ cleanPlanName(p.planName, p.brandName) }}（¥{{ p.priceAmount }} / {{ p.quotaRaw }} · {{ p.billingCycle }}）
          </option>
        </select>
      </label>

      <a :href="compareHref" class="ty-btn-primary">
        只看差异 →
      </a>
    </div>

    <div class="ty-selector-meta">
      <span>资料报价，当前在售状态待核实。</span>
      <span v-if="quickDiff" style="margin-left:8px;color:#082D38;font-weight:600;">
        {{ quickDiff }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { PLANS, getPlanById } from '../utils/data';

const leftId = ref('guangsuyun-p01'); // 光速云 · 极速版 25元 168GB
const rightId = ref('flycat-p01'); // 飞猫云 · 星耀版 25元 150GB

const selectablePlans = computed(() =>
  PLANS.filter((p) => !p.isHistoricalBrand && p.priceAmount !== null)
);

function cleanPlanName(name: string, brand: string): string {
  return name.replace(new RegExp(`^${brand}[·・\\s]*`), '').replace(/^飞猫[·・]/, '');
}

function swap() {
  const tmp = leftId.value;
  leftId.value = rightId.value;
  rightId.value = tmp;
}

const compareHref = computed(
  () => `/tools/compare/?plans=${encodeURIComponent(leftId.value)},${encodeURIComponent(rightId.value)}&diff=1`
);

const quickDiff = computed(() => {
  const a = getPlanById(leftId.value);
  const b = getPlanById(rightId.value);
  if (!a || !b) return '';
  if (a.billingCycle !== b.billingCycle) {
    return `注意：${a.billingCycle} 与 ${b.billingCycle} 付款周期不同，需按条件对比。`;
  }
  const priceDiff = (a.priceAmount ?? 0) - (b.priceAmount ?? 0);
  if (a.quotaGb !== null && b.quotaGb !== null && a.quotaUnit === 'GB' && b.quotaUnit === 'GB') {
    const qDiff = a.quotaGb - b.quotaGb;
    if (priceDiff === 0 && qDiff !== 0) {
      return qDiff > 0
        ? `同价 ¥${a.priceAmount}：左侧标称多 ${qDiff}GB（仍须核对倍率与设备条件）`
        : `同价 ¥${a.priceAmount}：右侧标称多 ${Math.abs(qDiff)}GB（仍须核对倍率与设备条件）`;
    }
    if (priceDiff === 0 && qDiff === 0) {
      return `同价 ¥${a.priceAmount} 同标称 ${a.quotaGb}GB：重点比较客户端、线路与设备限制。`;
    }
  }
  return `标价差 ¥${Math.abs(priceDiff).toFixed(2)}，点击进入对比台查看全部差异与待确认项。`;
});
</script>
