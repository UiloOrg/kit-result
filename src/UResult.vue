<script lang="ts">
/** 结果状态。
 * @en Result status. */
export type ResultStatus = 'empty' | 'info' | 'warning' | 'error' | 'success' | 'loading';

/** 结果组件尺寸。
 * @en Result size. */
export type ResultSize = 'sm' | 'md' | 'lg';

/** 操作按钮视觉变体。
 * @en Action visual variant. */
export type ResultActionVariant = 'primary' | 'secondary' | 'danger';

/** 结果组件属性。
 * @en Result props. */
export interface Props {
  /**
   * 状态；决定默认图标、颜色与无障碍语义。
   * @default 'empty'
   * @en Status; controls the default visual and accessibility semantics.
   */
  status?: ResultStatus;
  /** 标题。
   * @en Title. */
  title?: string;
  /** 说明文本。
   * @en Description. */
  description?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Size.
   */
  size?: ResultSize;
  /** 自定义图片地址；加载失败时回退状态图标。
   * @en Custom image URL; falls back to the status icon when loading fails. */
  image?: string;
  /** 自定义图片替代文本。
   * @en Alternative text for the custom image. */
  imageAlt?: string;
  /**
   * 是否显示状态图标；`loading` 状态始终显示加载指示器。
   * @default true
   * @en Whether to show the status icon; the loading indicator always renders for `loading`.
   */
  showIcon?: boolean;
  /** 操作按钮文案；为空时不显示自动按钮。
   * @en Action label; empty hides the automatic button. */
  actionText?: string;
  /** 操作按钮视觉变体；默认按状态推导。
   * @en Action visual variant; derived from the status by default. */
  actionVariant?: ResultActionVariant;
}

/** 结果组件事件。
 * @en Result events. */
export interface Emits {
  /** 点击自动操作按钮时触发。
   * @en Emitted when the automatic action button is clicked. */
  action: [];
}

/** 结果组件插槽。
 * @en Result slots. */
export interface Slots {
  /** 自定义状态视觉，优先于图片与默认图标。
   * @en Custom status visual; takes precedence over image and the default icon. */
  icon: () => unknown;
  /** 说明与操作区之间的补充内容。
   * @en Extra content between the description and the action. */
  default: () => unknown;
  /** 自定义操作区，优先于自动按钮。
   * @en Custom action area; takes precedence over the automatic button. */
  action: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { computed, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  status: 'empty',
  size: 'md',
  actionVariant: undefined,
  title: '',
  description: '',
  image: '',
  imageAlt: '',
  showIcon: true,
  actionText: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UResult', rawProps);
const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'] as const, 'UResult');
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
const resolvedActionVariant = computed(
  () => props.actionVariant ?? (props.status === 'empty' ? 'secondary' : 'primary'),
);
const role = computed(() => {
  if (props.status === 'error') return 'alert';
  if (['success', 'loading', 'info', 'warning'].includes(props.status)) return 'status';
  return undefined;
});
const live = computed(() => {
  if (props.status === 'error') return 'assertive';
  if (['success', 'loading', 'info', 'warning'].includes(props.status)) return 'polite';
  return undefined;
});
const iconPaths: Record<Exclude<ResultStatus, 'loading'>, string[]> = {
  empty: ['M4 7h16v12H4z', 'M4 7l2-3h12l2 3', 'M9 12h6'],
  info: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 11v5', 'M12 8h.01'],
  warning: ['M12 3 2 21h20Z', 'M12 9v5', 'M12 17h.01'],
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
    :class="[`u-result--${resolvedSize}`, `u-result--${status}`]"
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
          :class="`u-result__action-button--${resolvedActionVariant}`"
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
  width: var(--uilo-size-96);
  height: var(--uilo-size-96);
  object-fit: contain;
}

.u-result__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-40);
  height: var(--uilo-size-40);
  background: var(--uilo-color-bg-subtle);
  border-radius: var(--uilo-radius-full);
}

.u-result__icon svg {
  width: var(--uilo-size-22);
  height: var(--uilo-size-22);
}

.u-result__icon--error {
  color: var(--uilo-color-state-danger);
  background: var(--uilo-color-state-danger-bg);
}

.u-result__icon--info {
  color: var(--uilo-color-state-info);
  background: var(--uilo-color-state-info-bg);
}

.u-result__icon--warning {
  color: var(--uilo-color-state-warning);
  background: var(--uilo-color-state-warning-bg);
}

.u-result__icon--success {
  color: var(--uilo-color-state-success);
  background: var(--uilo-color-state-success-bg);
}

.u-result__spinner {
  width: var(--uilo-size-28);
  height: var(--uilo-size-28);
  border: var(--uilo-border-width-heavy) solid var(--uilo-color-border-strong);
  border-top-color: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
  animation: u-result-spin 0.8s linear infinite;
}

.u-result--sm .u-result__icon {
  width: var(--uilo-size-32);
  height: var(--uilo-size-32);
}

.u-result--sm .u-result__icon svg {
  width: var(--uilo-size-18);
  height: var(--uilo-size-18);
}

.u-result--sm .u-result__spinner {
  width: var(--uilo-size-22);
  height: var(--uilo-size-22);
  border-width: var(--uilo-border-width-strong);
}

.u-result--lg .u-result__icon {
  width: var(--uilo-size-48);
  height: var(--uilo-size-48);
}

.u-result--lg .u-result__icon svg {
  width: var(--uilo-size-26);
  height: var(--uilo-size-26);
}

.u-result--lg .u-result__spinner {
  width: var(--uilo-size-34);
  height: var(--uilo-size-34);
}

.u-result--sm .u-result__image {
  width: var(--uilo-size-72);
  height: var(--uilo-size-72);
}

.u-result--lg .u-result__image {
  width: var(--uilo-size-120);
  height: var(--uilo-size-120);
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
  max-width: var(--uilo-size-420);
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
  min-height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: var(--uilo-space-2) var(--uilo-space-4);
  font-family: inherit;
  font-size: var(--uilo-font-size-13);
  border-radius: var(--uilo-radius-md);
  cursor: pointer;
}

.u-result__action-button--primary {
  color: var(--uilo-color-action-primary-fg);
  background: var(--uilo-color-action-primary);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-action-primary);
}

@media (hover: hover) and (pointer: fine) {
  .u-result__action-button--primary:hover {
    background: var(--uilo-color-action-primary-hover);
    border-color: var(--uilo-color-action-primary-hover);
  }
}

.u-result__action-button--secondary {
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
}

.u-result__action-button--secondary:hover {
  background: var(--uilo-color-bg-subtle);
}

.u-result__action-button--danger {
  color: var(--uilo-color-text-inverse);
  background: var(--uilo-color-state-danger);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-state-danger);
}

@media (hover: hover) and (pointer: fine) {
  .u-result__action-button--danger:hover {
    background: var(--uilo-color-state-danger-fg);
    border-color: var(--uilo-color-state-danger-fg);
  }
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
