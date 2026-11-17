# UEmpty 空状态

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

列表或页面的空状态占位。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-empty](https://github.com/UiloOrg/kit-empty)

## 安装

```bash
pnpm add @uilo/kit-empty
```

## 使用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';

import { UEmpty } from '@uilo/kit-empty';
</script>

<template>
  <UEmpty title="暂无应用" description="安装后可在这里启动与更新。">
    <template #action><UButton variant="primary">浏览市场</UButton></template>
  </UEmpty>
</template>
```

## 示例

- `BasicDemo.vue`：基础用法

## API

### 属性

| 属性           | 类型         | 默认值  | 说明                               |
| -------------- | ------------ | ------- | ---------------------------------- |
| `title?`       | `string`     | `''`    | 标题。                             |
| `description?` | `string`     | `—`     | 说明文本。                         |
| `size?`        | `'sm'        | 'md'`   | `'md'`                             | 尺寸。 |
| `loading?`     | `boolean`    | `false` | 是否加载中。                       |
| `image?`       | `string`     | `—`     | 图片地址；加载失败时回退内置图标。 |
| `actionText?`  | `string`     | `—`     | 操作按钮文案。                     |
| `onAction?`    | `() => void` | `—`     | 操作按钮点击回调。                 |

### 插槽

| 插槽     | 说明       |
| -------- | ---------- |
| `action` | 操作区域。 |
