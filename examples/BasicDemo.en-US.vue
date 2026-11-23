<script setup lang="ts">
import { UResult } from '@uilo/kit-result';

const browse = (): void => undefined;
</script>

<template>
  <UResult
    status="empty"
    title="No apps yet"
    description="Install apps to launch and update them here."
    action-text="Browse marketplace"
    @action="browse"
  />
</template>
