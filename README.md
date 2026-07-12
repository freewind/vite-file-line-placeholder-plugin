# vite-file-line-placeholder-plugin

把 `.ts` / `.tsx` 里的 `$FL$` 替换成源码坐标：

```ts
"/abs/path/file.tsx:12:8"
```

## 安装

```bash
pnpm add vite-file-line-placeholder-plugin
```

如果是直接装这个 repo：

```bash
pnpm add <git-repo-url>
```

仓库已带 `prepare`，安装时会先构建 `dist`。

## 用法

```ts
import { defineConfig } from 'vite'
import { fileLinePlaceholderPlugin } from 'vite-file-line-placeholder-plugin'

export default defineConfig({
  plugins: [fileLinePlaceholderPlugin()],
})
```

代码里直接写：

```ts
const source = $FL$
```

如果要换占位符：

```ts
fileLinePlaceholderPlugin({ marker: '__FL__' })
```

## demo

```bash
pnpm install
pnpm demo:install
pnpm demo:dev
pnpm demo:build
```

demo 在 [demo](./demo)。

## 发布

```bash
pnpm release:npm
```

默认 `patch` bump → `pnpm version patch` → `pnpm publish --no-git-checks`
