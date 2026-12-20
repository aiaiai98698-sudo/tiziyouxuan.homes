<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
      <strong style="color:#082D38;font-size:17px;">AI 工具实体档案（共 {{ AI_TOOLS.length }} 份）</strong>
      <input v-model="q" type="search" class="ty-input" style="max-width:240px;padding:7px 12px;font-size:13px;" placeholder="搜索名称、分类或提供方..." aria-label="搜索AI工具" />
    </div>
    <div class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>编号</th>
            <th>工具名称</th>
            <th>分类</th>
            <th>提供方</th>
            <th>定位与使用限制</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in filtered" :key="t.toolId">
            <td class="ty-num">{{ t.toolId }}</td>
            <td>
              <strong>{{ t.name }}</strong>
              <div v-if="t.officialUrl" style="font-size:12px;">
                <a :href="t.officialUrl" target="_blank" rel="noopener noreferrer" style="color:#08796E;">官方入口 ↗</a>
              </div>
            </td>
            <td>{{ t.category || '待分类' }}</td>
            <td>{{ t.provider || '未知' }}</td>
            <td>
              <div>{{ t.summary }}</div>
              <div v-if="t.limitations" style="font-size:12px;color:#56666E;margin-top:4px;">限制：{{ t.limitations }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { AI_TOOLS } from '../utils/data';
const q = ref('');
const filtered = computed(() => {
  const kw = q.value.trim().toLowerCase();
  if (!kw) return AI_TOOLS;
  return AI_TOOLS.filter((t) => `${t.toolId} ${t.name} ${t.category} ${t.provider || ''} ${t.summary}`.toLowerCase().includes(kw));
});
</script>
