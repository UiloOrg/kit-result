<script setup lang="ts">
import { UResult } from '@uilo/kit-result';
</script>

<template>
  <div class="gallery-demo">
    <UResult size="sm" status="empty" title="No apps" />
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-result) {
  padding: var(--uilo-space-2);
}
</style>
