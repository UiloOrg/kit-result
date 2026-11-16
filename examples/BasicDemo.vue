<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UEmpty } from '@uilo/kit-empty';
</script>

<template>
  <UEmpty title="暂无应用" description="安装后可在这里启动与更新。">
    <template #action><UButton variant="primary">浏览市场</UButton></template>
  </UEmpty>
</template>
