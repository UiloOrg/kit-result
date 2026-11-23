<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const browse = (): void => undefined;
</script>

<template>
  <UResult
    status="empty"
    title="暂无应用"
    description="安装后可在这里启动与更新。"
    action-text="浏览市场"
    @action="browse"
  />
</template>
