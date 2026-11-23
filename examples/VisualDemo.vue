<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const illustration =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2371717a%22 stroke-width=%221.5%22%3E%3Crect x=%223%22 y=%223%22 width=%2218%22 height=%2218%22 rx=%223%22/%3E%3Cpath d=%22M7 15l3-3 3 3 4-4%22/%3E%3C/svg%3E';
</script>

<template>
  <div class="result-visuals">
    <section class="demo-item">
      <h3 class="demo-item__title">自定义图片</h3>
      <UResult
        status="empty"
        title="自定义插图"
        description="使用 image 替换默认状态图标。"
        :image="illustration"
        image-alt="空状态示意图"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">无图标</h3>
      <UResult
        status="success"
        title="仅显示文案"
        description="设置 show-icon 为 false 隐藏状态图标。"
        :show-icon="false"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">危险操作</h3>
      <UResult
        status="error"
        title="删除失败"
        description="请确认权限后重试。"
        action-text="重试"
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
