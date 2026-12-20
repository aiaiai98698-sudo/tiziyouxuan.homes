<template>
  <div class="ty-panel">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
      <strong style="color:#082D38;font-size:17px;">客户端实体库（50 条平台记录归并 → {{ CLIENTS.length }} 个实体）</strong>
      <input v-model="q" type="search" class="ty-input" style="max-width:240px;padding:7px 12px;font-size:13px;" placeholder="筛选客户端或平台..." aria-label="筛选客户端" />
    </div>
    <div class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>#</th>
            <th>客户端名称</th>
            <th>覆盖平台</th>
            <th>内核 / 协议线索</th>
            <th>授权 / 费用线索</th>
            <th>来源行</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.clientId">
            <td class="ty-num">{{ String(c.order).padStart(2, '0') }}</td>
            <td><strong>{{ c.name }}</strong></td>
            <td>{{ c.platformsRaw }}</td>
            <td>{{ c.kernel || c.protocolsRaw || '待核实' }}</td>
            <td>{{ c.pricingRaw || '待核实' }}</td>
            <td class="ty-num">L{{ c.sourceLine }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { CLIENTS } from '../utils/data';
const q = ref('');
const filtered = computed(() => {
  const kw = q.value.trim().toLowerCase();
  if (!kw) return CLIENTS;
  return CLIENTS.filter((c) => `${c.name} ${c.platformsRaw} ${c.kernel || ''} ${c.pricingRaw || ''}`.toLowerCase().includes(kw));
});
</script>
