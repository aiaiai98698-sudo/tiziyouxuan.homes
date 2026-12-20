<template>
  <div class="ty-panel">
    <h3 style="margin:0 0 14px;color:#082D38;font-size:18px;">套餐降档分析器（逐月独立重置口径）</h3>

    <div class="ty-grid-3" style="margin-bottom:16px;">
      <div>
        <label class="ty-form-label" for="dg-cp">当前月费 (元)</label>
        <input id="dg-cp" v-model.number="currentPrice" type="number" min="0" step="0.5" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="dg-cq">当前月流量 (GB)</label>
        <input id="dg-cq" v-model.number="currentQuota" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="dg-margin">用户自选安全余量 (%)</label>
        <input id="dg-margin" v-model.number="safetyMargin" type="number" min="0" max="100" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="dg-lp">目标低档月费 (元)</label>
        <input id="dg-lp" v-model.number="lowerPrice" type="number" min="0" step="0.5" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="dg-lq">目标低档月流量 (GB)</label>
        <input id="dg-lq" v-model.number="lowerQuota" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="dg-months">历史月用量（GB，逗号分隔）</label>
        <input
          id="dg-months"
          v-model="usageText"
          type="text"
          class="ty-input ty-num"
          placeholder="例如：82, 95, 118, 162, 90"
        />
      </div>
    </div>

    <div class="ty-grid-4" style="margin-bottom:14px;">
      <div class="ty-stat-card">
        <div class="ty-stat-label">平均 / 中位数 / 最高</div>
        <div class="ty-stat-value" style="font-size:19px;">
          {{ result.avgUsage ?? '—' }} / {{ result.medianUsage ?? '—' }} / {{ result.maxUsage ?? '—' }}
        </div>
        <div class="ty-stat-sub">单位：GB（样本 {{ result.sampleCount }} 个月）</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">P90 / P95 分位</div>
        <div class="ty-stat-value" style="font-size:19px;">
          {{ result.p90Usage !== null ? `${result.p90Usage} / ${result.p95Usage}` : '样本不足' }}
        </div>
        <div class="ty-stat-sub">至少 6 个月样本才输出</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">低档覆盖 / 不足月份</div>
        <div class="ty-stat-value" :style="result.shortfallMonths > 0 ? 'color:#B93C2C;' : 'color:#08796E;'">
          {{ result.coveredMonths }} / {{ result.shortfallMonths }}
        </div>
        <div class="ty-stat-sub">含余量有效阈值 {{ result.effectiveLowerThreshold }}GB</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">理论月省 / 年省</div>
        <div class="ty-stat-value">¥{{ result.monthlySavings }}</div>
        <div class="ty-stat-sub">年化 ¥{{ result.yearlySavings }}（不含锁定期成本）</div>
      </div>
    </div>

    <div v-if="result.sampleWarning" class="ty-badge ty-badge-coral" style="white-space:normal;padding:8px 12px;margin-bottom:12px;">
      {{ result.sampleWarning }}
    </div>

    <div class="ty-answer-box" style="margin:0;">
      <strong>降档结论：</strong>{{ result.verdict }}
      <div style="font-size:12px;color:#56666E;margin-top:6px;">
        提示：若当前处于年付锁定期或无法退差价，理论节省金额不等于立即可取回的现金收益；请同时确认设备数量、客户端支持及功能差异。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { calcDowngrade } from '../utils/calculators';

const currentPrice = ref(45);
const currentQuota = ref(300);
const lowerPrice = ref(25);
const lowerQuota = ref(150);
const safetyMargin = ref(10);
const usageText = ref('92, 108, 115, 162, 98, 112');

const parsedUsages = computed(() =>
  usageText.value
    .split(/[,，\s]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n) && n >= 0)
    .slice(0, 12)
);

const result = computed(() =>
  calcDowngrade({
    monthlyUsages: parsedUsages.value,
    currentPrice: currentPrice.value,
    currentQuotaGb: currentQuota.value,
    lowerPrice: lowerPrice.value,
    lowerQuotaGb: lowerQuota.value,
    safetyMarginPct: safetyMargin.value,
  })
);
</script>
