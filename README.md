# UResult Result

English | [简体中文](https://github.com/UiloOrg/kit-result/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Displays empty, error, success and loading states with one shared layout and action area.

- Category：Feedback
- Since：0.1.0
- Repository：[UiloOrg/kit-result](https://github.com/UiloOrg/kit-result)

## Install

```bash
pnpm add @uilo/kit-result
```

## Usage

```vue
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
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Four states
- `VisualDemo.en-US.vue`: Visual variants

## API

### Props

| Prop             | Type                  | Default   | Description                                                                        |
| ---------------- | --------------------- | --------- | ---------------------------------------------------------------------------------- |
| `status?`        | `ResultStatus`        | `'empty'` | Status; controls the default visual and accessibility semantics.                   |
| `title?`         | `string`              | `—`       | Title.                                                                             |
| `description?`   | `string`              | `—`       | Description.                                                                       |
| `size?`          | `ResultSize`          | `'md'`    | Size.                                                                              |
| `image?`         | `string`              | `—`       | Custom image URL; falls back to the status icon when loading fails.                |
| `imageAlt?`      | `string`              | `—`       | Alternative text for the custom image.                                             |
| `showIcon?`      | `boolean`             | `true`    | Whether to show the status icon; the loading indicator always renders for loading. |
| `actionText?`    | `string`              | `—`       | Action label; empty hides the automatic button.                                    |
| `actionVariant?` | `ResultActionVariant` | `—`       | Action visual variant; derived from the status by default.                         |

### Events

| Event    | Payload | Description                                          |
| -------- | ------- | ---------------------------------------------------- |
| `action` | `[]`    | Emitted when the automatic action button is clicked. |

### Slots

| Slot      | Payload | Description                                                             |
| --------- | ------- | ----------------------------------------------------------------------- |
| `icon`    | —       | Custom status visual; takes precedence over image and the default icon. |
| `default` | —       | Extra content between the description and the action.                   |
| `action`  | —       | Custom action area; takes precedence over the automatic button.         |

### Type definitions

#### `ResultStatus`

Result status.

```ts
'empty' | 'error' | 'success' | 'loading';
```

#### `ResultSize`

Result size.

```ts
'sm' | 'md' | 'lg';
```

#### `ResultActionVariant`

Action visual variant.

```ts
'primary' | 'secondary' | 'danger';
```
