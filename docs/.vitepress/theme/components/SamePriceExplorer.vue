<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
      <h3 style="margin:0;color:#082D38;font-size:18px;">月付同价分组浏览器</h3>
      <div style="display:flex;gap:8px;">
        <button
          type="button"
          class="ty-btn-secondary"
          style="padding:6px 12px;font-size:13px;"
          :style="!includeHistorical ? 'background:#082D38;color:#fff !important;border-color:#082D38;' : ''"
          @click="includeHistorical = false"
        >
          排除历史档案（13 组 / 43 条）
        </button>
        <button
          type="button"
          class="ty-btn-secondary"
          style="padding:6px 12px;font-size:13px;"
          :style="includeHistorical ? 'background:#082D38;color:#fff !important;border-color:#082D38;' : ''"
          @click="includeHistorical = true"
        >
          含历史档案（17 组 / 57 条）
        </button>
      </div>
    </div>

    <div class="ty-grid-4" style="margin-bottom:18px;">
      <div class="ty-stat-card">
        <div class="ty-stat-label">月付记录数</div>
        <div class="ty-stat-value">{{ dataset.totalMonthlyRows }}</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">涉及品牌数</div>
        <div class="ty-stat-value">{{ dataset.distinctBrands }}</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">不同月付价位</div>
        <div class="ty-stat-value">{{ dataset.distinctPrices }}</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">多品牌同价组</div>
        <div class="ty-stat-value" style="color:#08796E;">{{ dataset.multiBrandGroupCount }}</div>
        <div class="ty-stat-sub">共 {{ dataset.multiBrandRowCount }} 条原始记录</div>
      </div>
    </div>

    <div class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>月付价位</th>
            <th>品牌数</th>
            <th>记录数</th>
            <th>包含品牌与标称流量</th>
            <th>标注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="g in dataset.groups" :key="g.priceCny">
            <td class="ty-num" style="font-weight:800;color:#082D38;">¥{{ g.priceCny }}/月</td>
            <td class="ty-num">{{ g.brandCount }}</td>
            <td class="ty-num">{{ g.planCount }}</td>
            <td>
              <span v-for="(pid, idx) in g.planIds" :key="pid">
                <a :href="`/brands/${getPlan(pid)?.brandId}/`" style="color:#082D38;text-decoration:none;font-weight:600;">
                  {{ getPlan(pid)?.brandName }}
                </a>
                <span style="color:#56666E;font-size:13px;">（{{ getPlan(pid)?.quotaRaw }}）</span>
                <span v-if="idx < g.planIds.length - 1"> · </span>
              </span>
            </td>
            <td>
              <span v-if="g.hasHistorical" class="ty-badge ty-badge-hist">含历史</span>
              <span v-else-if="g.hasCustomOrLimited" class="ty-badge ty-badge-coral">含定制/活动</span>
              <span v-else class="ty-badge ty-badge-teal">常规资料</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { COMPARISON_GROUPS, getPlanById } from '../utils/data';

const includeHistorical = ref(false);
const dataset = computed(() =>
  includeHistorical.value ? COMPARISON_GROUPS.samePriceAll : COMPARISON_GROUPS.samePriceActive
);

function getPlan(pid: string) {
  return getPlanById(pid);
}
</script>
