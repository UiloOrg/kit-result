<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const retry = (): void => undefined;
</script>

<template>
  <div class="result-features">
    <section class="demo-item">
      <h3 class="demo-item__title">空状态</h3>
      <UResult status="empty" title="暂无数据" description="创建第一条记录后会显示在这里。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">信息状态</h3>
      <UResult status="info" title="新版本可用" description="更新后即可使用新功能。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">警告状态</h3>
      <UResult status="warning" title="配额不足" description="请清理空间后继续。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UResult
        status="error"
        title="加载失败"
        description="网络异常，请重试"
        action-text="重试"
        @action="retry"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">成功状态</h3>
      <UResult status="success" title="保存成功" description="更改已同步。" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">加载状态</h3>
      <UResult status="loading" description="正在加载，请稍候" />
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
