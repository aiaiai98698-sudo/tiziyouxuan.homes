<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px;">
      <h3 style="margin:0;color:#082D38;font-size:18px;">额外流量价值计算器</h3>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        <button
          v-for="preset in demandPresets"
          :key="preset"
          type="button"
          class="ty-btn-secondary"
          style="padding:6px 12px;font-size:13px;"
          :style="demandGb === preset ? 'background:#082D38;color:#fff !important;border-color:#082D38;' : ''"
          @click="demandGb = preset"
        >
          月需求 {{ preset }}GB
        </button>
      </div>
    </div>

    <div class="ty-grid-3" style="margin-bottom:18px;">
      <div>
        <label class="ty-form-label" for="et-qa">方案 A 标称月流量 (GB)</label>
        <input id="et-qa" v-model.number="quotaA" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="et-pa">方案 A 月费 (元)</label>
        <input id="et-pa" v-model.number="priceA" type="number" min="0" step="0.1" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="et-mult">计费倍率（条件假设）</label>
        <input id="et-mult" v-model.number="multiplier" type="number" min="0.1" step="0.1" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="et-qb">方案 B 标称月流量 (GB)</label>
        <input id="et-qb" v-model.number="quotaB" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="et-pb">方案 B 月费 (元)</label>
        <input id="et-pb" v-model.number="priceB" type="number" min="0" step="0.1" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="et-demand">预计实际月需求 (GB)</label>
        <input id="et-demand" v-model.number="demandGb" type="number" min="0" class="ty-input ty-num" />
      </div>
    </div>

    <!-- Dual Side Visual Bars -->
    <div class="ty-grid-2" style="margin-bottom:18px;">
      <div style="border:1px solid #DCE5E7;border-radius:12px;padding:16px;background:#F7F9FA;">
        <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:#082D38;margin-bottom:8px;">
          <span>{{ labelA }}（{{ quotaA }}GB / ¥{{ priceA }}）</span>
          <span class="ty-num">满足 {{ result.satisfiedA }}GB</span>
        </div>
        <div style="height:14px;background:#DCE5E7;border-radius:999px;overflow:hidden;position:relative;">
          <div
            :style="{
              width: barPct(result.satisfiedA, Math.max(demandGb, result.effectiveCapA, result.effectiveCapB)) + '%',
              height: '100%',
              background: '#FF745F'
            }"
          ></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#56666E;margin-top:8px;" class="ty-num">
          <span>未用额度：{{ result.unusedA }}GB</span>
          <span :style="result.shortfallA > 0 ? 'color:#B93C2C;font-weight:700;' : ''">
            {{ result.shortfallA > 0 ? `缺少 ${result.shortfallA}GB` : '完全满足需求' }}
          </span>
        </div>
      </div>

      <div style="border:1px solid #DCE5E7;border-radius:12px;padding:16px;background:#F4FBFB;">
        <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;color:#082D38;margin-bottom:8px;">
          <span>{{ labelB }}（{{ quotaB }}GB / ¥{{ priceB }}）</span>
          <span class="ty-num">满足 {{ result.satisfiedB }}GB</span>
        </div>
        <div style="height:14px;background:#DCE5E7;border-radius:999px;overflow:hidden;position:relative;">
          <div
            :style="{
              width: barPct(result.satisfiedB, Math.max(demandGb, result.effectiveCapA, result.effectiveCapB)) + '%',
              height: '100%',
              background: '#13B8A6'
            }"
          ></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#56666E;margin-top:8px;" class="ty-num">
          <span>未用额度：{{ result.unusedB }}GB</span>
          <span :style="result.shortfallB > 0 ? 'color:#B93C2C;font-weight:700;' : ''">
            {{ result.shortfallB > 0 ? `缺少 ${result.shortfallB}GB` : '完全满足需求' }}
          </span>
        </div>
      </div>
    </div>

    <div class="ty-grid-4" style="margin-bottom:14px;">
      <div class="ty-stat-card">
        <div class="ty-stat-label">标称额度差</div>
        <div class="ty-stat-value">{{ result.extraNominalGb }} GB</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">额外有效满足量</div>
        <div class="ty-stat-value" :style="result.extraEffectiveGb > 0 ? 'color:#08796E;' : ''">
          {{ result.extraEffectiveGb }} GB
        </div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">额外月费支出</div>
        <div class="ty-stat-value">¥{{ result.extraCost }}</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">每新增 1GB 实际成本</div>
        <div class="ty-stat-value" style="font-size:20px;">
          {{ result.costPerExtraEffectiveGb !== null ? `¥${result.costPerExtraEffectiveGb.toFixed(4)}` : '无新增收益' }}
        </div>
      </div>
    </div>

    <div class="ty-answer-box" style="margin:0;">
      <strong>计算结论：</strong>{{ result.verdict }}
      <div style="font-size:12px;color:#56666E;margin-top:6px;">
        计算公式：{{ result.formulaNote }}（单一倍率未知时仅作条件模拟，不代表官方已核实倍率。）
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { calcExtraTraffic } from '../utils/calculators';

const props = withDefaults(
  defineProps<{
    initQuotaA?: number;
    initQuotaB?: number;
    initPriceA?: number;
    initPriceB?: number;
    initDemand?: number;
    labelA?: string;
    labelB?: string;
  }>(),
  {
    initQuotaA: 150,
    initQuotaB: 168,
    initPriceA: 25,
    initPriceB: 25,
    initDemand: 160,
    labelA: '方案 A（如飞猫云星耀版）',
    labelB: '方案 B（如光速云极速版）',
  }
);

const quotaA = ref(props.initQuotaA);
const quotaB = ref(props.initQuotaB);
const priceA = ref(props.initPriceA);
const priceB = ref(props.initPriceB);
const demandGb = ref(props.initDemand);
const multiplier = ref(1);
const demandPresets = [80, 150, 160, 168, 200];

const result = computed(() =>
  calcExtraTraffic({
    quotaA: quotaA.value,
    quotaB: quotaB.value,
    priceA: priceA.value,
    priceB: priceB.value,
    demandGb: demandGb.value,
    multiplier: multiplier.value,
  })
);

function barPct(val: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(100, Math.round((val / max) * 100));
}
</script>
