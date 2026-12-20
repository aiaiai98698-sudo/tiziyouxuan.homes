<template>
  <p style="font-size:13px;color:#56666E;margin:14px 0;line-height:1.6;">
    <strong>商业关系说明：</strong>
    {{ text || '梯子优选是独立第三方消费比较与套餐研究平台。页面若含商业推广链接，均会以「含推广链接，通过链接注册可能为本站带来佣金」明确标注。商业合作顺序独立于客观参数、计算公式与证据核验状态。' }}
  </p>
</template>

<script setup lang="ts">
defineProps<{ text?: string }>();
</script>
