<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const retry = (): void => undefined;
</script>

<template>
  <div class="result-features">
    <section class="demo-item">
      <h3 class="demo-item__title">Empty</h3>
      <UResult status="empty" title="No data" description="The first record will appear here." />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Info</h3>
      <UResult
        status="info"
        title="Update available"
        description="Update to use the new features."
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Warning</h3>
      <UResult status="warning" title="Quota low" description="Free up space to continue." />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Error</h3>
      <UResult
        status="error"
        title="Load failed"
        description="Check your network and try again."
        action-text="Retry"
        @action="retry"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Success</h3>
      <UResult status="success" title="Saved" description="Your changes are synced." />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UResult status="loading" description="Loading, please wait" />
    </section>
  </div>
</template>

<style scoped>
.result-features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

@media (width <= 640px) {
  .result-features {
    grid-template-columns: 1fr;
  }
}
</style>
