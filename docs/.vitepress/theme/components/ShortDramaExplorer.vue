<template>
  <div class="ty-panel">
    <h3 style="margin:0 0 10px;color:#082D38;font-size:18px;">AI 短剧与 AI 漫剧工具档案（{{ SHORT_DRAMA.total }} 份 · 6 类）</h3>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
      <span v-for="cat in SHORT_DRAMA.categories" :key="cat" class="ty-badge ty-badge-teal">{{ cat }}</span>
    </div>
    <p style="font-size:13px;color:#56666E;margin:0 0 14px;">
      九步工作流：{{ SHORT_DRAMA.workflowSteps.join(' → ') }}
    </p>
    <div class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>编号</th>
            <th>工具 / 产品</th>
            <th>制作环节</th>
            <th>研究定位与核验限制</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in SHORT_DRAMA.tools" :key="t.toolId">
            <td class="ty-num">{{ t.toolId }}</td>
            <td><strong>{{ t.name }}</strong></td>
            <td>{{ t.category }}</td>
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
import { SHORT_DRAMA } from '../utils/data';
</script>
