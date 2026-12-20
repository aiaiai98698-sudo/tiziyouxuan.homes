<template>
  <div class="ty-compare-desk">
    <div class="ty-panel" style="margin-top:0;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;">
        <div style="font-weight:800;font-size:17px;color:#082D38;">
          选择 2 至 4 款套餐横向对照
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button
            type="button"
            class="ty-btn-secondary"
            :style="diffOnly ? 'background:#082D38;color:#fff !important;border-color:#082D38;' : ''"
            @click="diffOnly = !diffOnly"
          >
            {{ diffOnly ? '已开启：只看差异与待确认' : '只看差异' }}
          </button>
          <button type="button" class="ty-btn-secondary" @click="swapFirstTwo">
            交换前两项 ⇄
          </button>
          <button
            v-if="selectedIds.length < 4"
            type="button"
            class="ty-btn-secondary"
            @click="addSlot"
          >
            + 添加对比项
          </button>
          <button type="button" class="ty-btn-secondary" @click="resetDefault">
            重置默认
          </button>
        </div>
      </div>

      <div class="ty-grid-2" :style="selectedIds.length > 2 ? 'grid-template-columns:repeat(auto-fit,minmax(220px,1fr));' : ''">
        <div
          v-for="(id, idx) in selectedIds"
          :key="idx"
          style="border:1.5px solid #DCE5E7;border-radius:12px;padding:12px 14px;background:#fff;"
        >
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#56666E;">
              <span
                :style="{
                  width:'10px',height:'10px',display:'inline-block',
                  borderRadius: idx === 1 ? '999px' : '2px',
                  background: slotColors[idx % slotColors.length]
                }"
              ></span>
              候选 {{ idx + 1 }}
            </span>
            <div style="display:flex;gap:8px;">
              <button
                type="button"
                style="border:0;background:transparent;color:#08796E;font-size:12px;font-weight:600;cursor:pointer;"
                @click="shortlist.toggle(id)"
              >
                {{ shortlist.has(id) ? '已加清单' : '+ 优选清单' }}
              </button>
              <button
                v-if="selectedIds.length > 2"
                type="button"
                style="border:0;background:transparent;color:#B93C2C;font-size:12px;cursor:pointer;"
                @click="removeSlot(idx)"
              >
                移除
              </button>
            </div>
          </div>
          <select v-model="selectedIds[idx]" class="ty-input" :aria-label="`选择候选套餐 ${idx + 1}`">
            <optgroup label="在售资料套餐（非历史档案）">
              <option v-for="p in activePlans" :key="p.planId" :value="p.planId">
                {{ p.brandName }} · {{ p.planName }}（¥{{ p.priceAmount }} / {{ p.billingCycle }} / {{ p.quotaRaw }}）
              </option>
            </optgroup>
            <optgroup label="历史档案记录（仅供核查）">
              <option v-for="p in historicalPlans" :key="p.planId" :value="p.planId">
                [历史] {{ p.brandName }} · {{ p.planName }}（¥{{ p.priceAmount }} / {{ p.billingCycle }} / {{ p.quotaRaw }}）
              </option>
            </optgroup>
          </select>
        </div>
      </div>

      <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:16px;font-size:13px;color:#56666E;">
        <span>已显示 <strong>{{ visibleRows.length }}</strong> 项指标（共 {{ allRows.length }} 项）</span>
        <span>存在差异：<strong>{{ diffCount }}</strong> 项</span>
        <span>待确认 / 未知：<strong>{{ pendingCount }}</strong> 项（即使双方均未知也保留在待确认区，不视为相同）</span>
      </div>
    </div>

    <!-- Decision Summary -->
    <div v-if="summaryPoints.length" class="ty-answer-box">
      <div style="font-weight:800;color:#082D38;margin-bottom:8px;">对比决策摘要（基于当前资料自动计算）</div>
      <ul style="margin:0;padding-left:18px;font-size:14px;line-height:1.7;">
        <li v-for="(pt, i) in summaryPoints" :key="i">{{ pt }}</li>
      </ul>
    </div>

    <!-- Comparison Table -->
    <div class="ty-table-wrap">
      <table class="ty-table">
        <thead>
          <tr>
            <th style="min-width:140px;">对比维度</th>
            <th style="min-width:96px;">状态</th>
            <th v-for="(p, idx) in selectedPlans" :key="p.planId + '-' + idx" style="min-width:180px;">
              <span style="display:inline-flex;align-items:center;gap:6px;">
                <span
                  :style="{
                    width:'9px',height:'9px',display:'inline-block',
                    borderRadius: idx === 1 ? '999px' : '2px',
                    background: slotColors[idx % slotColors.length]
                  }"
                ></span>
                {{ p.brandName }}
              </span>
              <div style="font-size:12px;font-weight:500;color:#56666E;margin-top:2px;">{{ p.planName }}</div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in visibleRows"
            :key="row.key"
            :class="{ 'is-diff': row.status === 'different', 'is-pending': row.isPending }"
          >
            <td>
              <strong>{{ row.label }}</strong>
              <div v-if="row.note" style="font-size:12px;color:#56666E;margin-top:4px;line-height:1.45;">
                {{ row.note }}
              </div>
            </td>
            <td>
              <EvidenceBadge :status="row.status" :label="row.statusLabel" />
            </td>
            <td v-for="(val, vi) in row.values" :key="vi" class="ty-num">
              <span v-if="val !== null">{{ val }}</span>
              <span v-else style="color:#B93C2C;font-size:13px;">未知 / 待核实</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { PLANS, buildComparisonRows, getPlanById } from '../utils/data';
import type { PlanRecord } from '../utils/types';
import { useShortlist } from '../composables/useShortlist';

const shortlist = useShortlist();
const slotColors = ['#13B8A6', '#FF745F', '#082D38', '#6B8F9E'];

const selectedIds = ref<string[]>(['guangsuyun-p01', 'flycat-p01']);
const diffOnly = ref(false);

const activePlans = computed(() => PLANS.filter((p) => !p.isHistoricalBrand));
const historicalPlans = computed(() => PLANS.filter((p) => p.isHistoricalBrand));

onMounted(() => {
  if (typeof window === 'undefined') return;
  const sp = new URLSearchParams(window.location.search);
  const param = sp.get('plans');
  if (param) {
    const valid = param
      .split(',')
      .map((s) => s.trim())
      .filter((id) => getPlanById(id))
      .slice(0, 4);
    if (valid.length >= 2) selectedIds.value = valid;
  }
  if (sp.get('diff') === '1') diffOnly.value = true;
});

const selectedPlans = computed<PlanRecord[]>(() =>
  selectedIds.value
    .map((id) => getPlanById(id))
    .filter((p): p is PlanRecord => Boolean(p))
);

const allRows = computed(() => buildComparisonRows(selectedPlans.value));

const visibleRows = computed(() => {
  if (!diffOnly.value) return allRows.value;
  return allRows.value.filter((r) => r.isDifference || r.isPending || r.key === 'brand' || r.key === 'plan');
});

const diffCount = computed(() => allRows.value.filter((r) => r.status === 'different').length);
const pendingCount = computed(() => allRows.value.filter((r) => r.isPending).length);

const summaryPoints = computed(() => {
  const list = selectedPlans.value;
  if (list.length < 2) return [];
  const pts: string[] = [];
  const [a, b] = list;
  if (a.isHistoricalBrand || b.isHistoricalBrand) {
    pts.push('注意：当前对比包含历史档案品牌，不得将其视为当前已核实在售套餐或进行现行排行。');
  }
  if (a.billingCycle !== b.billingCycle) {
    pts.push(`付款周期不一致（${a.billingCycle} vs ${b.billingCycle}），不可直接比较标价高低，请结合首次付款门槛与长期锁定风险判断。`);
  } else if (a.priceAmount !== null && b.priceAmount !== null) {
    const pd = +(a.priceAmount - b.priceAmount).toFixed(2);
    if (pd === 0) pts.push(`前两项同为 ${a.billingCycle} ¥${a.priceAmount}，属于同价对照。`);
    else pts.push(`${a.brandName} 标价比 ${b.brandName} ${pd > 0 ? '高' : '低'} ¥${Math.abs(pd)} / ${a.billingCycle}。`);
  }
  if (a.quotaGb !== null && b.quotaGb !== null && a.quotaUnit === 'GB' && b.quotaUnit === 'GB' && a.resetRaw === b.resetRaw) {
    const qd = a.quotaGb - b.quotaGb;
    if (qd !== 0) {
      pts.push(
        `标称额度差：${qd > 0 ? a.brandName : b.brandName} 多 ${Math.abs(qd)}GB（${Math.abs((qd / Math.min(a.quotaGb, b.quotaGb)) * 100).toFixed(1)}%）。标称额度不等于速度优势，且若实际月用量低于较小额度，多出的流量没有直接容量收益。`
      );
    } else {
      pts.push(`前两项标称额度均为 ${a.quotaGb}GB（${a.resetRaw}），建议重点核查客户端要求、设备限制、计费倍率与退款条款。`);
    }
  }
  pts.push(`当前有 ${pendingCount.value} 项字段存在未知/待核实/历史状态，购买前应优先向服务商确认缺失条件。`);
  return pts;
});

function swapFirstTwo() {
  if (selectedIds.value.length < 2) return;
  const arr = [...selectedIds.value];
  const t = arr[0];
  arr[0] = arr[1];
  arr[1] = t;
  selectedIds.value = arr;
}

function addSlot() {
  if (selectedIds.value.length >= 4) return;
  const candidate = activePlans.value.find((p) => !selectedIds.value.includes(p.planId));
  if (candidate) selectedIds.value.push(candidate.planId);
}

function removeSlot(idx: number) {
  if (selectedIds.value.length <= 2) return;
  selectedIds.value.splice(idx, 1);
}

function resetDefault() {
  selectedIds.value = ['guangsuyun-p01', 'flycat-p01'];
  diffOnly.value = false;
}
</script>
