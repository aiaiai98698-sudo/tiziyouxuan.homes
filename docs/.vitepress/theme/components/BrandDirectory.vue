<template>
  <div>
    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0 20px;">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="ty-btn-secondary"
        style="padding:7px 14px;font-size:13px;"
        :style="filter === tab.key ? 'background:#082D38;color:#fff !important;border-color:#082D38;' : ''"
        @click="filter = tab.key"
      >
        {{ tab.label }}（{{ tab.count }}）
      </button>
      <input
        v-model="q"
        type="search"
        class="ty-input"
        style="max-width:260px;margin-left:auto;padding:8px 12px;font-size:14px;"
        placeholder="搜索品牌名或研究方向..."
        aria-label="搜索品牌"
      />
    </div>

    <div class="ty-grid-3">
      <a
        v-for="b in filtered"
        :key="b.brandId"
        :href="b.canonicalPath"
        style="display:flex;flex-direction:column;justify-content:space-between;border:1px solid #DCE5E7;border-radius:14px;padding:18px;background:#fff;text-decoration:none;color:inherit;transition:box-shadow 0.2s,border-color 0.2s;"
      >
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <span style="font-size:12px;font-weight:700;color:#56666E;" class="ty-num">
              {{ String(b.displayOrder).padStart(2, '0') }}
            </span>
            <EvidenceBadge :status="b.isHistorical ? 'historical' : (b.displayOrder === 1 ? 'verified' : 'user_supplied')" :label="b.tierLabel" />
          </div>
          <div style="font-size:19px;font-weight:800;color:#082D38;margin-bottom:6px;">{{ b.name }}</div>
          <div style="font-size:13px;color:#56666E;line-height:1.55;margin-bottom:12px;">
            {{ b.researchFocus || b.summary.slice(0, 60) }}
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding-top:10px;border-top:1px solid #EFF4F5;font-size:12px;color:#56666E;">
          <span class="ty-num">{{ b.planCount }} 条报价记录</span>
          <span>·</span>
          <span v-if="b.hasSpeedtestScreenshot" style="color:#08796E;font-weight:600;">含测速快照</span>
          <span v-else-if="b.hasHistoricalTextSpeed">含历史文字记录</span>
          <span v-else>无实测图</span>
        </div>
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { ACTIVE_BRANDS, BRANDS, COMMERCIAL_BRANDS, HISTORICAL_BRANDS } from '../utils/data';

const filter = ref<'all' | 'commercial' | 'other' | 'historical'>('all');
const q = ref('');

const tabs = [
  { key: 'all' as const, label: '全部收录', count: BRANDS.length },
  { key: 'commercial' as const, label: '指定商业顺序', count: COMMERCIAL_BRANDS.length },
  { key: 'other' as const, label: '其他非历史品牌', count: ACTIVE_BRANDS.length - COMMERCIAL_BRANDS.length },
  { key: 'historical' as const, label: '历史档案', count: HISTORICAL_BRANDS.length },
];

const filtered = computed(() => {
  const kw = q.value.trim().toLowerCase();
  return BRANDS.filter((b) => {
    if (filter.value === 'commercial' && !b.isCommercialRecommended) return false;
    if (filter.value === 'other' && (b.isCommercialRecommended || b.isHistorical)) return false;
    if (filter.value === 'historical' && !b.isHistorical) return false;
    if (kw) {
      const hay = `${b.name} ${b.slug} ${b.researchFocus} ${b.protocols.join(' ')} ${b.routes.join(' ')}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });
});
</script>
