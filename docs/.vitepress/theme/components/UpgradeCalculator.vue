<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:16px;">
      <h3 style="margin:0;color:#082D38;font-size:18px;">套餐升档收益计算器</h3>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        <button
          v-for="d in [140, 160, 280, 320]"
          :key="d"
          type="button"
          class="ty-btn-secondary"
          style="padding:6px 12px;font-size:13px;"
          :style="demandGb === d ? 'background:#082D38;color:#fff !important;border-color:#082D38;' : ''"
          @click="demandGb = d"
        >
          需求 {{ d }}GB
        </button>
      </div>
    </div>

    <div class="ty-grid-3" style="margin-bottom:18px;">
      <div>
        <label class="ty-form-label" for="up-cur-p">现有月费 (元)</label>
        <input id="up-cur-p" v-model.number="currentPrice" type="number" min="0" step="0.5" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="up-cur-q">现有标称流量 (GB/月)</label>
        <input id="up-cur-q" v-model.number="currentQuota" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="up-mult">计费倍率假设</label>
        <input id="up-mult" v-model.number="multiplier" type="number" min="0.1" step="0.1" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="up-tgt-p">候选高档月费 (元)</label>
        <input id="up-tgt-p" v-model.number="targetPrice" type="number" min="0" step="0.5" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="up-tgt-q">候选高档标称流量 (GB/月)</label>
        <input id="up-tgt-q" v-model.number="targetQuota" type="number" min="0" class="ty-input ty-num" />
      </div>
      <div>
        <label class="ty-form-label" for="up-demand">预计实际月需求 (GB)</label>
        <input id="up-demand" v-model.number="demandGb" type="number" min="0" class="ty-input ty-num" />
      </div>
    </div>

    <div class="ty-grid-4" style="margin-bottom:16px;">
      <div class="ty-stat-card">
        <div class="ty-stat-label">每月多付金额</div>
        <div class="ty-stat-value">¥{{ result.monthlyExtraCost }}</div>
        <div class="ty-stat-sub">年化多付 ¥{{ result.yearlyExtraCost }}</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">新增标称流量成本</div>
        <div class="ty-stat-value" style="font-size:21px;">
          {{ result.costPerExtraNominalGb !== null ? `¥${result.costPerExtraNominalGb.toFixed(4)}/GB` : '—' }}
        </div>
        <div class="ty-stat-sub">标称增加 {{ result.extraNominalGb }}GB</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">实际新增满足量</div>
        <div class="ty-stat-value" :style="result.extraEffectiveGb > 0 ? 'color:#08796E;' : ''">
          {{ result.extraEffectiveGb }} GB
        </div>
        <div class="ty-stat-sub">升档后剩余 {{ result.remainingAfterUpgrade }}GB</div>
      </div>
      <div class="ty-stat-card">
        <div class="ty-stat-label">每新增 1GB 实际成本</div>
        <div class="ty-stat-value" style="font-size:21px;color:#B93C2C;">
          {{ result.costPerExtraEffectiveGb !== null ? `¥${result.costPerExtraEffectiveGb.toFixed(4)}` : '无新增收益' }}
        </div>
        <div class="ty-stat-sub">
          {{ result.shortfallAfterUpgrade > 0 ? `仍缺 ${result.shortfallAfterUpgrade}GB` : '完全覆盖需求' }}
        </div>
      </div>
    </div>

    <div class="ty-answer-box" style="margin:0;">
      <strong>升档评估：</strong>{{ result.verdict }}
      <div style="font-size:12px;color:#56666E;margin-top:6px;">
        示例预设：飞猫云星耀版（¥25 / 150GB）→ 飞猫云星环版（¥45 / 300GB）。容量收益与设备数、线路、售后等非容量权益需分开核实，未知功能变化不能默认视为升级收益。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { calcUpgrade } from '../utils/calculators';

const currentPrice = ref(25);
const currentQuota = ref(150);
const targetPrice = ref(45);
const targetQuota = ref(300);
const demandGb = ref(160);
const multiplier = ref(1);

const result = computed(() =>
  calcUpgrade({
    currentPrice: currentPrice.value,
    currentQuotaGb: currentQuota.value,
    targetPrice: targetPrice.value,
    targetQuotaGb: targetQuota.value,
    demandGb: demandGb.value,
    multiplier: multiplier.value,
  })
);
</script>
