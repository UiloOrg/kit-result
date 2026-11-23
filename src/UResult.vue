<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

import type { Emits, Props, ResultStatus, Slots } from './result.types';

const props = withDefaults(defineProps<Props>(), {
  status: 'empty',
  title: '',
  description: '',
  image: '',
  imageAlt: '',
  showIcon: true,
  actionText: '',
});
const emit = defineEmits<Emits>();
const size = useComponentSize(props, ['sm', 'md', 'lg'] as const);
defineSlots<Slots>();

const imageFailed = ref(false);
watch(
  () => props.image,
  () => {
    imageFailed.value = false;
  },
);
const showImage = computed(() => Boolean(props.image) && !imageFailed.value);
const isLoading = computed(() => props.status === 'loading');
const showStatusIcon = computed(() => props.showIcon && props.status !== 'loading');
const actionVariant = computed(
  () => props.actionVariant ?? (props.status === 'empty' ? 'secondary' : 'primary'),
);
const role = computed(() => {
  if (props.status === 'error') return 'alert';
  if (props.status === 'success' || props.status === 'loading') return 'status';
  return undefined;
});
const live = computed(() => {
  if (props.status === 'error') return 'assertive';
  if (props.status === 'success' || props.status === 'loading') return 'polite';
  return undefined;
});
const iconPaths: Record<Exclude<ResultStatus, 'loading'>, string[]> = {
  empty: ['M4 7h16v12H4z', 'M4 7l2-3h12l2 3', 'M9 12h6'],
  error: ['M12 3 2 21h20Z', 'M12 9v5', 'M12 17h.01'],
  success: ['M21 12a9 9 0 1 1-3-6.7', 'm8 12 3 3 5-6'],
};
const paths = computed(() => {
  if (props.status === 'loading') return [];
  return iconPaths[props.status];
});
</script>

<template>
  <div
    class="u-result"
    :class="[`u-result--${size}`, `u-result--${status}`]"
    :role="role"
    :aria-live="live"
    :aria-busy="isLoading ? 'true' : undefined"
    :aria-atomic="status === 'error' ? 'true' : undefined"
  >
    <slot name="icon">
      <span v-if="isLoading" class="u-result__spinner" aria-hidden="true" />
      <img
        v-else-if="showImage"
        class="u-result__image"
        :src="image"
        :alt="imageAlt"
        @error="imageFailed = true"
      />
      <span
        v-else-if="showStatusIcon"
        class="u-result__icon"
        :class="`u-result__icon--${status}`"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path
            v-for="path in paths"
            :key="path"
            :d="path"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </slot>

    <p v-if="title" class="u-result__title">{{ title }}</p>
    <p v-if="description" class="u-result__description">{{ description }}</p>
    <div v-if="$slots.default" class="u-result__body">
      <slot />
    </div>

    <div v-if="actionText || $slots.action" class="u-result__action">
      <slot name="action">
        <button
          v-if="actionText"
          type="button"
          class="u-result__action-button"
          :class="`u-result__action-button--${actionVariant}`"
          @click="emit('action')"
        >
          {{ actionText }}
        </button>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.u-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-8) var(--uilo-space-4);
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-sans);
  text-align: center;
}

.u-result--sm {
  padding: var(--uilo-space-4) var(--uilo-space-3);
}

.u-result--lg {
  padding: var(--uilo-space-12) var(--uilo-space-6);
}

.u-result__image {
  width: 96px;
  height: 96px;
  object-fit: contain;
}

.u-result__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-full);
}

.u-result__icon svg {
  width: 22px;
  height: 22px;
}

.u-result__icon--error {
  color: var(--uilo-color-state-danger);
  background: var(--uilo-color-state-danger-bg);
}

.u-result__icon--success {
  color: var(--uilo-color-state-success);
  background: var(--uilo-color-state-success-bg);
}

.u-result__spinner {
  width: 28px;
  height: 28px;
  border: 3px solid var(--uilo-color-border-strong);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-result-spin 0.8s linear infinite;
}

.u-result--sm .u-result__icon {
  width: 32px;
  height: 32px;
}

.u-result--sm .u-result__icon svg {
  width: 18px;
  height: 18px;
}

.u-result--sm .u-result__spinner {
  width: 22px;
  height: 22px;
  border-width: 2px;
}

.u-result--lg .u-result__icon {
  width: 48px;
  height: 48px;
}

.u-result--lg .u-result__icon svg {
  width: 26px;
  height: 26px;
}

.u-result--lg .u-result__spinner {
  width: 34px;
  height: 34px;
}

.u-result--sm .u-result__image {
  width: 72px;
  height: 72px;
}

.u-result--lg .u-result__image {
  width: 120px;
  height: 120px;
}

.u-result__title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
  font-weight: var(--uilo-font-weight-medium);
}

.u-result--sm .u-result__title {
  font-size: var(--uilo-font-size-13);
}

.u-result--lg .u-result__title {
  font-size: var(--uilo-font-size-16);
}

.u-result__description {
  max-width: 420px;
  margin: 0;
  font-size: var(--uilo-font-size-13);
}

.u-result--sm .u-result__description {
  font-size: var(--uilo-font-size-12);
}

.u-result__body {
  width: 100%;
}

.u-result__action {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  margin-top: var(--uilo-space-1);
}

.u-result__action-button {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  font-family: inherit;
  font-size: var(--uilo-font-size-13);
  border-radius: var(--uilo-radius-md);
  cursor: pointer;
}

.u-result__action-button:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
}

.u-result__action-button--primary {
  color: var(--uilo-color-action-primary-fg);
  background: var(--uilo-color-action-primary);
  border: 1px solid var(--uilo-color-action-primary);
}

.u-result__action-button--primary:hover {
  background: var(--uilo-color-action-primary-hover);
  border-color: var(--uilo-color-action-primary-hover);
}

.u-result__action-button--secondary {
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  border: 1px solid var(--uilo-color-border-default);
}

.u-result__action-button--secondary:hover {
  background: var(--uilo-color-bg-subtle);
}

.u-result__action-button--danger {
  color: var(--uilo-color-text-inverse);
  background: var(--uilo-color-state-danger);
  border: 1px solid var(--uilo-color-state-danger);
}

.u-result__action-button--danger:hover {
  background: var(--uilo-color-state-danger-fg);
  border-color: var(--uilo-color-state-danger-fg);
}

@keyframes u-result-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-result__spinner {
    animation: none;
  }
}
</style>
