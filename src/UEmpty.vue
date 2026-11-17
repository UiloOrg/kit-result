<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

import type { Props, Slots } from './empty.types';

const props = withDefaults(defineProps<Props>(), {
  title: '',
  description: '',
  loading: false,
});
const size = useComponentSize(props, ['sm', 'md']);
defineSlots<Slots>();

const imageFailed = ref(false);
watch(
  () => props.image,
  () => {
    imageFailed.value = false;
  },
);
const showImage = computed(() => Boolean(props.image) && !imageFailed.value);
</script>

<template>
  <div class="u-empty" :class="`u-empty--${size}`">
    <span v-if="loading" class="u-empty__loading" role="status" aria-live="polite" />
    <img
      v-else-if="showImage"
      class="u-empty__image"
      :src="image"
      alt=""
      @error="imageFailed = true"
    />
    <div v-else class="u-empty__icon" aria-hidden="true" />
    <p v-if="title" class="u-empty__title">{{ title }}</p>
    <p v-if="description" class="u-empty__description">{{ description }}</p>
    <div v-if="$slots.action || actionText" class="u-empty__action">
      <slot name="action">
        <button v-if="actionText" type="button" class="u-empty__action-button" @click="onAction">
          {{ actionText }}
        </button>
      </slot>
    </div>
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
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-full);
}

.u-empty__image {
  width: 96px;
  height: 96px;
  object-fit: contain;
}

.u-empty__loading {
  width: 24px;
  height: 24px;
  border: 2px solid var(--uilo-color-border-strong);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-empty-spin 0.8s linear infinite;
}

.u-empty__title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-empty__description {
  margin: 0;
  font-size: var(--uilo-font-size-12);
}

.u-empty__action-button {
  padding: var(--uilo-space-1) var(--uilo-space-3);
  color: var(--uilo-color-action-primary);
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-md);
}

@keyframes u-empty-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-empty__loading {
    animation: none;
  }
}
</style>
