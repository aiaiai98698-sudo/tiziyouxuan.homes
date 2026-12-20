<template>
  <span class="ty-brand-lockup" style="display:inline-flex;align-items:center;gap:10px;">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      :width="size"
      :height="size"
      fill="none"
      aria-hidden="true"
    >
      <polygon points="10,12 40,12 31,42 1,42" fill="#13B8A6" transform="translate(3,0)" />
      <polygon points="24,22 54,22 45,52 15,52" fill="#FF745F" fill-opacity="0.96" transform="translate(3,0)" />
      <polygon points="27,22 36,22 31,42 22,42" fill="#082D38" fill-opacity="0.22" transform="translate(3,0)" />
    </svg>
    <span v-if="showText" style="font-weight:800;color:#082D38;letter-spacing:0.03em;">梯子优选</span>
  </span>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number;
    showText?: boolean;
  }>(),
  { size: 28, showText: true }
);
</script>
