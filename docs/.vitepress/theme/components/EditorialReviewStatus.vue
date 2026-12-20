<template>
  <div class="ty-panel" style="padding:14px 18px;background:#F7F9FA;font-size:13px;line-height:1.6;">
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">
      <span class="ty-badge ty-badge-muted">{{ labelText }}</span>
      <span style="color:#24363D;">资料整理日期：<strong>{{ date || '2026-12-20' }}</strong></span>
      <span v-if="sourceNote" style="color:#56666E;">来源：{{ sourceNote }}</span>
    </div>
    <p v-if="disclaimer" style="margin:8px 0 0;color:#56666E;">
      {{ disclaimer }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  status?: string;
  date?: string;
  sourceNote?: string;
  disclaimer?: string;
}>();

const labelText = computed(() => {
  const map: Record<string, string> = {
    draft: '草稿编写中',
    fact_checked: '已做资料核对',
    pending_human_review: '待人工复核',
    approved: '已人工审核',
    published: '已正式发布',
    needs_update: '待更新',
    archived: '历史归档',
  };
  return map[props.status || 'pending_human_review'] || '待人工复核';
});
</script>
