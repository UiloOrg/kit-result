<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

import type { Props, Slots } from './empty.types';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  description: '',
});
const size = useComponentSize(props, ['sm', 'md']);

defineSlots<Slots>();
</script>

<template>
  <div class="u-empty" :class="`u-empty--${size}`">
    <div class="u-empty__icon" aria-hidden="true" />
    <p v-if="title" class="u-empty__title">{{ title }}</p>
    <p v-if="description" class="u-empty__description">{{ description }}</p>
    <div v-if="$slots.action" class="u-empty__action"><slot name="action" /></div>
  </div>
</template>

<style scoped>
.u-empty {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-8) var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  text-align: center;
}

.u-empty--sm {
  padding: var(--uilo-space-4) var(--uilo-space-3);
}

.u-empty__icon {
  width: 40px;
  height: 40px;
  border: 2px dashed var(--uilo-color-border-strong);
  border-radius: var(--uilo-radius-lg);
  opacity: 0.6;
}

.u-empty__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.u-empty__description {
  margin: 0;
  font-size: var(--uilo-font-size-12);
  max-width: 36ch;
}

.u-empty__action {
  margin-top: var(--uilo-space-2);
}
</style>
