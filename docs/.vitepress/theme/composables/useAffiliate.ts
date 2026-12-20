import { computed, ref } from 'vue';
import { AFFILIATE_CONFIG } from '../utils/data';

const globalOverride = ref<boolean | null>(null);

export function useAffiliate() {
  const isEnabled = computed(() => {
    if (globalOverride.value !== null) return globalOverride.value;
    return Boolean(AFFILIATE_CONFIG.globalEnabled);
  });

  function setGlobalEnabled(val: boolean) {
    globalOverride.value = val;
  }

  function getLink(brandId: string) {
    return AFFILIATE_CONFIG.links.find((l) => l.brandId === brandId) || null;
  }

  return {
    isEnabled,
    setGlobalEnabled,
    getLink,
    disclosureText: AFFILIATE_CONFIG.disclosureText,
  };
}
