# @uilo/kit-result — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- 取代 `UEmpty` 与 `UErrorState`；不得再新增同布局的状态组件。
- `status` 决定语义：error 使用 alert，loading / success 使用 status；不得由调用方重复声明。
- 状态视觉、标题、说明与操作区共用同一布局；不得为单一状态复制结构。
