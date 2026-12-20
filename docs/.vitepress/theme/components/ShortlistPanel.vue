<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
      <div>
        <h3 style="margin:0;color:#082D38;font-size:18px;">本地优选清单与决策报告</h3>
        <div style="font-size:13px;color:#56666E;margin-top:4px;">
          仅保存在您的浏览器本地存储中，不上传服务器，不收集账号、密码或订阅链接。
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;" class="ty-no-print">
        <a
          v-if="shortlist.items.value.length >= 2"
          :href="compareUrl"
          class="ty-btn-primary"
          style="padding:9px 16px;font-size:13px;"
        >
          进入对比台 ({{ Math.min(4, shortlist.items.value.length) }})
        </a>
        <button v-if="shortlist.items.value.length" type="button" class="ty-btn-secondary" style="padding:8px 14px;font-size:13px;" @click="copyReport">
          {{ copied ? '已复制文本' : '复制纯文本报告' }}
        </button>
        <button v-if="shortlist.items.value.length" type="button" class="ty-btn-secondary" style="padding:8px 14px;font-size:13px;" @click="exportMd">
          导出 Markdown
        </button>
        <button v-if="shortlist.items.value.length" type="button" class="ty-btn-secondary" style="padding:8px 14px;font-size:13px;" @click="printPage">
          本地打印
        </button>
        <button v-if="shortlist.items.value.length" type="button" class="ty-btn-secondary" style="padding:8px 14px;font-size:13px;color:#B93C2C !important;" @click="shortlist.clear()">
          清空全部
        </button>
      </div>
    </div>

    <div v-if="shortlist.items.value.length === 0" class="ty-answer-box" style="margin:0;">
      当前清单为空。您可以在下方快捷添加常见对照套餐，或在 <a href="/tools/compare/">同价横评台</a> 中点击「+ 优选清单」。
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
        <button type="button" class="ty-btn-secondary" @click="shortlist.add('guangsuyun-p01')">+ 光速云极速版（¥25 / 168GB）</button>
        <button type="button" class="ty-btn-secondary" @click="shortlist.add('flycat-p01')">+ 飞猫云星耀版（¥25 / 150GB）</button>
        <button type="button" class="ty-btn-secondary" @click="shortlist.add('xingdaomeng-p01')">+ 星岛梦超量150G（¥25 / 150GB）</button>
      </div>
    </div>

    <div v-else>
      <div
        v-for="(item, idx) in hydrated"
        :key="item.planId"
        style="border:1px solid #DCE5E7;border-radius:12px;padding:14px 16px;margin-bottom:12px;background:#fff;"
      >
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <strong style="color:#082D38;font-size:16px;">{{ item.plan.brandName }} · {{ item.plan.planName }}</strong>
            <span class="ty-num" style="margin-left:10px;color:#56666E;font-size:14px;">
              ¥{{ item.plan.priceAmount }} / {{ item.plan.billingCycle }} · {{ item.plan.quotaRaw }}（{{ item.plan.resetRaw }}）
            </span>
          </div>
          <div style="display:flex;gap:8px;" class="ty-no-print">
            <button v-if="idx > 0" type="button" class="ty-btn-secondary" style="padding:4px 10px;font-size:12px;" @click="shortlist.move(idx, idx - 1)">上移</button>
            <button v-if="idx < hydrated.length - 1" type="button" class="ty-btn-secondary" style="padding:4px 10px;font-size:12px;" @click="shortlist.move(idx, idx + 1)">下移</button>
            <button type="button" class="ty-btn-secondary" style="padding:4px 10px;font-size:12px;color:#B93C2C !important;" @click="shortlist.remove(item.planId)">移除</button>
          </div>
        </div>
        <div style="margin-top:10px;">
          <label :for="`note-${item.planId}`" style="font-size:12px;color:#56666E;">私人备注（仅本地保存，不写入分享链接）：</label>
          <input
            :id="`note-${item.planId}`"
            :value="item.note"
            type="text"
            class="ty-input"
            style="margin-top:4px;font-size:13px;"
            placeholder="例如：待向客服确认同时在线设备数与当前是否可退"
            @input="shortlist.updateNote(item.planId, ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>

      <div class="ty-answer-box" style="margin-top:16px;">
        <strong>自动生成的决策报告预览：</strong>
        <pre style="white-space:pre-wrap;font-family:var(--ty-font-mono);font-size:12px;line-height:1.65;margin:10px 0 0;color:#24363D;">{{ reportText }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { getPlanById } from '../utils/data';
import { useShortlist } from '../composables/useShortlist';

const shortlist = useShortlist();
const copied = ref(false);

const hydrated = computed(() =>
  shortlist.items.value
    .map((it) => {
      const plan = getPlanById(it.planId);
      return plan ? { ...it, plan } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
);

const compareUrl = computed(() => {
  const ids = hydrated.value.slice(0, 4).map((x) => x.planId).join(',');
  return `/tools/compare/?plans=${encodeURIComponent(ids)}&diff=1`;
});

const reportText = computed(() => {
  const lines = [
    '# 梯子优选｜本地消费决策报告',
    `生成日期：${new Date().toISOString().slice(0, 10)}`,
    '商业声明：梯子优选为独立第三方消费研究平台，若含推广链接会明确披露；以下仅汇总用户本地所选资料报价。',
    '',
    '## 候选套餐清单',
  ];
  for (const x of hydrated.value) {
    lines.push(
      `- ${x.plan.brandName} · ${x.plan.planName}：¥${x.plan.priceAmount} / ${x.plan.billingCycle}，标称 ${x.plan.quotaRaw}（${x.plan.resetRaw}），来源：${x.plan.sourceFile} L${x.plan.sourceLine}`
    );
    if (x.note) lines.push(`  - 个人备注：${x.note}`);
  }
  lines.push('', '## 购买前建议核实事项');
  lines.push('- 当前在售状态、实际结算金额与优惠适用条件');
  lines.push('- 计费倍率、同时在线设备上限与第三方订阅格式');
  lines.push('- 退款条款、售后渠道及 AI/流媒体实际可用情况');
  return lines.join('\n');
});

async function copyReport() {
  try {
    await navigator.clipboard.writeText(reportText.value);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    // ignore clipboard errors
  }
}

function exportMd() {
  const blob = new Blob([reportText.value], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tiziyouxuan-report-${new Date().toISOString().slice(0, 10)}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

function printPage() {
  if (typeof window !== 'undefined') window.print();
}
</script>
