<template>
  <div>
    <p style="font-size:14px;color:#56666E;">
      以下 5 张图片来自用户提供的光速云测试与解锁截图目录（文件日期 2026-08-19，图内未显示完整拍摄日期且订阅域名已脱敏）。本站保留原图未裁切、未修改数值，并完整披露其中的失败、送中与异常记录。
    </p>
    <div class="ty-grid-2">
      <div v-for="s in snapshots" :key="s.snapshotId" class="ty-panel" style="margin:0;">
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px;">
          <EvidenceBadge status="measured" label="用户提供截图" />
          <EvidenceBadge status="pending_human_review" label="待复核日期与域名" />
        </div>
        <h3 style="margin:0 0 6px;font-size:15px;color:#082D38;">{{ s.testType }}</h3>
        <div style="font-size:12px;color:#56666E;margin-bottom:10px;">{{ s.environment }}</div>
        <a :href="s.file" target="_blank" rel="noopener noreferrer" title="点击查看未压缩原始快照">
          <img
            :src="getPreviewPath(s.file) || s.file"
            :alt="`光速云 ${s.testType}，文件日期 ${s.fileDate}`"
            width="720"
            height="720"
            loading="lazy"
            style="width:100%;height:auto;border:1px solid #DCE5E7;border-radius:8px;display:block;"
          />
        </a>
        <div style="font-size:12px;margin-top:6px;">
          <a :href="s.file" target="_blank" rel="noopener noreferrer" style="color:#08796E;font-weight:600;">查看未压缩原图 ↗</a>
        </div>
        <p style="font-size:12px;color:#24363D;margin:10px 0 0;line-height:1.6;">
          <strong>异常与限制说明：</strong>{{ s.notes }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PERFORMANCE, getPreviewPath } from '../utils/data';
const snapshots = PERFORMANCE.guangsuyunSnapshots20260819;
</script>
