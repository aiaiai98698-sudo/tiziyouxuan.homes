<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
      <strong style="color:#082D38;font-size:17px;">免费资源分享档案（共 {{ FREE_RESOURCES.length }} 份）</strong>
      <input v-model="q" type="search" class="ty-input" style="max-width:240px;padding:7px 12px;font-size:13px;" placeholder="搜索资源名称或分类..." aria-label="搜索免费资源" />
    </div>
    <div class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>编号</th>
            <th>资源名称</th>
            <th>分类</th>
            <th>说明与免费限制</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in filtered" :key="r.resourceId">
            <td class="ty-num">{{ r.resourceId }}</td>
            <td>
              <strong>{{ r.name }}</strong>
              <div v-if="r.officialUrl" style="font-size:12px;">
                <a :href="r.officialUrl" target="_blank" rel="noopener noreferrer" style="color:#08796E;">官方入口 ↗</a>
              </div>
            </td>
            <td>{{ r.category }}</td>
            <td>
              <div>{{ r.summary }}</div>
              <div v-if="r.limitations" style="font-size:12px;color:#56666E;margin-top:4px;">限制：{{ r.limitations }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { FREE_RESOURCES } from '../utils/data';
const q = ref('');
const filtered = computed(() => {
  const kw = q.value.trim().toLowerCase();
  if (!kw) return FREE_RESOURCES;
  return FREE_RESOURCES.filter((r) => `${r.resourceId} ${r.name} ${r.category} ${r.summary}`.toLowerCase().includes(kw));
});
</script>
