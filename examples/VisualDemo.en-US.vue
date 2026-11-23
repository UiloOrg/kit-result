<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const illustration =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2371717a%22 stroke-width=%221.5%22%3E%3Crect x=%223%22 y=%223%22 width=%2218%22 height=%2218%22 rx=%223%22/%3E%3Cpath d=%22M7 15l3-3 3 3 4-4%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="result-visuals">
    <section class="demo-item">
      <h3 class="demo-item__title">Custom image</h3>
      <UResult
        status="empty"
        title="Custom illustration"
        description="Use image to replace the default status icon."
        :image="illustration"
        image-alt="Empty state illustration"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Without icon</h3>
      <UResult
        status="success"
        title="Text only"
        description="Set show-icon to false to hide the status icon."
        :show-icon="false"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Danger action</h3>
      <UResult
        status="error"
        title="Delete failed"
        description="Check your permissions and try again."
        action-text="Retry"
        action-variant="danger"
      />
    </section>
  </div>
</template>

<style scoped>
.result-visuals {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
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

@media (width <= 900px) {
  .result-visuals {
    grid-template-columns: 1fr;
  }
}
</style>
