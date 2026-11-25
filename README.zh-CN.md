# UResult 结果状态

[English](https://github.com/UiloOrg/kit-result/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

统一展示空、错误、成功与加载状态，共用同一套布局与操作区。

- 分类：反馈
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-result](https://github.com/UiloOrg/kit-result)

## 安装

```bash
pnpm add @uilo/kit-result
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：四种状态
- `VisualDemo.vue`：视觉变体

## API

### 属性

| 属性             | 类型                  | 默认值    | 说明                                                 |
| ---------------- | --------------------- | --------- | ---------------------------------------------------- |
| `status?`        | `ResultStatus`        | `'empty'` | 状态；决定默认图标、颜色与无障碍语义。               |
| `title?`         | `string`              | `—`       | 标题。                                               |
| `description?`   | `string`              | `—`       | 说明文本。                                           |
| `size?`          | `ResultSize`          | `'md'`    | 尺寸。                                               |
| `image?`         | `string`              | `—`       | 自定义图片地址；加载失败时回退状态图标。             |
| `imageAlt?`      | `string`              | `—`       | 自定义图片替代文本。                                 |
| `showIcon?`      | `boolean`             | `true`    | 是否显示状态图标；`loading` 状态始终显示加载指示器。 |
| `actionText?`    | `string`              | `—`       | 操作按钮文案；为空时不显示自动按钮。                 |
| `actionVariant?` | `ResultActionVariant` | `—`       | 操作按钮视觉变体；默认按状态推导。                   |

### 事件

| 事件     | 参数 | 说明                     |
| -------- | ---- | ------------------------ |
| `action` | `[]` | 点击自动操作按钮时触发。 |

### 插槽

| 插槽      | 参数 | 说明                                   |
| --------- | ---- | -------------------------------------- |
| `icon`    | —    | 自定义状态视觉，优先于图片与默认图标。 |
| `default` | —    | 说明与操作区之间的补充内容。           |
| `action`  | —    | 自定义操作区，优先于自动按钮。         |

### 类型定义

#### `ResultStatus`

结果状态。

```ts
'empty' | 'error' | 'success' | 'loading';
```

#### `ResultSize`

结果组件尺寸。

```ts
'sm' | 'md' | 'lg';
```

#### `ResultActionVariant`

操作按钮视觉变体。

```ts
'primary' | 'secondary' | 'danger';
```
