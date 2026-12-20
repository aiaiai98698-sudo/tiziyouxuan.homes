<template>
  <span class="ty-badge" :class="badgeClass">
    <span v-if="label">{{ label }}</span>
    <span v-else>{{ mappedLabel }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { labelEvidence } from '../utils/data';

const props = defineProps<{
  status?: string | null;
  label?: string;
}>();

const mappedLabel = computed(() => labelEvidence(props.status));

const badgeClass = computed(() => {
  switch (props.status) {
    case 'verified':
    case 'measured':
    case 'same':
    case 'editor_calculated':
      return 'ty-badge-teal';
    case 'conflict':
    case 'different':
    case 'not_tested':
      return 'ty-badge-coral';
    case 'historical':
    case 'historical_archive':
      return 'ty-badge-hist';
    default:
      return 'ty-badge-muted';
  }
});
</script>
