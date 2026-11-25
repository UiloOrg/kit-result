# @uilo/kit-result — 组件子项目规则

> 共用规则：`docs/agents/AGENTS.md`；前端共享规则：`docs/agents/frontend/`。
> 本文件只写本组件的定位、命令与差异，不复制通用规则。

## 定位

- 包名：`@uilo/kit-result`
- 组件：`UResult`（统一空 / 错误 / 成功 / 加载状态），分类：`feedback`
- 取代 `UEmpty` 与 `UErrorState`；不得再新增同布局的状态组件。

## 命令

- 构建与校验：`pnpm build`、`pnpm typecheck`、`pnpm test`、`pnpm lint`、`pnpm lint:style`、`pnpm format:check`。
- 文档：`pnpm docs:gen`。全量门禁：`pnpm ci`；规则校验：`pnpm test:rules`。

## 独立开发

- 本包不依赖父仓：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint` 均可单独执行。
- 依赖从 `http://localhost:4873` 的 `@uilo` scope 安装；认证走 CI 的 `UILO_REGISTRY_TOKEN` 或用户级 `~/.npmrc`。

## 强制

- `status` 决定语义：error 使用 alert，loading / success 使用 status；不得由调用方重复声明。
- 状态视觉、标题、说明与操作区共用同一布局；不得为单一状态复制结构。
- 中文是唯一源：TSDoc 写中文；中文文案写 `src/i18n/zh-CN.json`，英文写 `src/i18n/en-US.json`；必要元数据（`name`/`since`/`examplesOrder`）在 `package.json` 的 `uilo`。
- 组件内不得硬编码用户可见文案；文案走 props / slots。
- 只消费 `--uilo-*` token；测试放 `tests/`。
