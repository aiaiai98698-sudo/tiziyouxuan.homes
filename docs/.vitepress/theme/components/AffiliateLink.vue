<template>
  <div v-if="activeLink" class="ty-affiliate-box">
    <div>
      <div style="font-weight:700;color:#082D38;font-size:15px;">
        {{ heading || `前往 ${activeLink.brandName} 注册页面` }}
        <span v-if="activeLink.couponCode" class="ty-badge ty-badge-teal" style="margin-left:8px;">
          新人码：{{ activeLink.couponCode }}
        </span>
      </div>
      <div class="ty-affiliate-disclosure">
        {{ activeLink.disclosure }} 优惠码与在售套餐以官方实际结算页为准。
      </div>
    </div>
    <a
      :href="activeLink.originalUrl"
      target="_blank"
      rel="nofollow sponsored noopener"
      class="ty-btn-primary"
      @click="onClick"
    >
      {{ ctaLabel || '前往官网了解 →' }}
    </a>
  </div>
  <div v-else-if="showDisabledNotice" class="ty-panel" style="background:#F7F9FA;margin:16px 0;font-size:13px;color:#56666E;">
    当前商业推广入口已关闭或该品牌未启用推广链接，本站全部客观研究、参数表与计算工具保持正常运行。
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAffiliate } from '../composables/useAffiliate';

const props = defineProps<{
  brandId: string;
  heading?: string;
  ctaLabel?: string;
  showDisabledNotice?: boolean;
}>();

const { isEnabled, getLink } = useAffiliate();

const activeLink = computed(() => {
  if (!isEnabled.value) return null;
  const link = getLink(props.brandId);
  if (!link || !link.enabled) return null;
  return link;
});

function onClick() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('ty:event', {
        detail: { name: 'affiliate_clicked', brandId: props.brandId },
      })
    );
  }
}
</script>
