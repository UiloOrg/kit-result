<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UEmpty } from '@uilo/kit-empty';
</script>

<template>
  <UEmpty title="No apps yet" description="Install apps to launch and update them here.">
    <template #action><UButton variant="primary">Browse marketplace</UButton></template>
  </UEmpty>
</template>
