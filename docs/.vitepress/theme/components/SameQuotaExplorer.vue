<template>
  <div class="ty-panel">
    <h3 style="margin:0 0 8px;color:#082D38;font-size:18px;">同价同额度研究数据库（9 组 · 27 条记录）</h3>
    <p style="font-size:13px;color:#56666E;margin:0 0 16px;">
      统计口径：排除 4 家历史档案，仅筛选付款周期为月付、流量重置明确为每月、额度为明确整数 GB 且价格与额度完全一致的多品牌分组。
    </p>
    <div class="ty-table-wrap" style="margin:0;">
      <table class="ty-table">
        <thead>
          <tr>
            <th>月付价位</th>
            <th>每月流量</th>
            <th>标称元/GB</th>
            <th>品牌数</th>
            <th>涉及品牌</th>
            <th>核查提示</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="g in groups" :key="`${g.priceCny}-${g.quotaGb}`">
            <td class="ty-num" style="font-weight:800;color:#082D38;">¥{{ g.priceCny }}</td>
            <td class="ty-num">{{ g.quotaGb }}GB</td>
            <td class="ty-num">¥{{ g.nominalPerGb.toFixed(4) }}</td>
            <td class="ty-num">{{ g.brandCount }}</td>
            <td>
              <span v-for="(bid, idx) in g.brandIds" :key="bid">
                <a :href="`/brands/${bid}/`" style="color:#08796E;font-weight:600;text-decoration:none;">
                  {{ g.brandNames[idx] }}
                </a>
                <span v-if="idx < g.brandIds.length - 1"> · </span>
              </span>
            </td>
            <td>
              <span v-if="g.hasCustom" class="ty-badge ty-badge-coral">定制服务，不可只比流量</span>
              <span v-else class="ty-badge ty-badge-muted">需核对客户端与设备限制</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { COMPARISON_GROUPS } from '../utils/data';
const groups = COMPARISON_GROUPS.samePriceSameQuotaActive.groups;
</script>
