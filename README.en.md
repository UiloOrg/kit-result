# UEmpty Empty

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Placeholder for empty lists or pages.

- Category：Feedback
- Since：0.1.0
- Docs：[empty](../../../docs/en/components/empty.md)

## Install

```bash
pnpm add @uilo/kit-empty
```

Import styles：

```ts
import '@uilo/kit-empty/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UEmpty } from '@uilo/kit-empty';
</script>

<template>
  <UEmpty title="No apps yet" description="Install apps to launch and update them here.">
    <template #action><UButton variant="primary">Browse marketplace</UButton></template>
  </UEmpty>
</template>
```

## API

### Props

| Prop           | Type     | Default | Description  |
| -------------- | -------- | ------- | ------------ |
| `title?`       | `string` | `''`    | Title.       |
| `description?` | `string` | `—`     | Description. |
| `size?`        | `'sm'    | 'md'`   | `'md'`       | Size. |

### Slots

| Slot     | Description  |
| -------- | ------------ |
| `action` | Action area. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
