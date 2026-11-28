# Node.js 快速开始

安装 `@opendataloader/pdf`，用 TypeScript 或 JavaScript 把 PDF 转换为 Markdown 或 JSON。需要 Java 11+ 与 Node.js 20+。

TypeScript 包与 Python API 保持一致，同时提供编程接口和 CLI（`npx @opendataloader/pdf`）。

## 环境要求

- Node.js 20 或更高版本
- 系统 `PATH` 中可用的 Java 11+

```bash
java -version
```

各平台安装 JDK：

| 系统 | 安装命令 |
|------|----------|
| macOS | `brew install --cask temurin` 或从 [Adoptium](https://adoptium.net/) 下载 |
| Ubuntu/Debian | `sudo apt install openjdk-17-jdk` |
| Windows | 从 [Adoptium](https://adoptium.net/) 下载安装包（会自动加入 PATH） |

> **Windows PATH 提示**：安装后如果 `java -version` 失败，请关闭并重新打开终端；仍然失败时手动把 `C:\Program Files\Eclipse Adoptium\jdk-<version>\bin` 加入系统 PATH。

## 安装

```bash
npm install @opendataloader/pdf
```

## 在 TypeScript 中转换

```typescript
import { convert } from "@opendataloader/pdf";

async function main() {
  await convert(["path/to/document.pdf", "path/to/folder"], {
    outputDir: "path/to/output",
    format: "json,html,pdf,markdown",
  });
}

main().catch((error) => {
  console.error("Error processing PDF:", error);
});
```

### `convert()` 常用选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `outputDir` | `string` | 输入文件所在目录 | 输出目录 |
| `password` | `string` | — | 加密 PDF 的密码 |
| `format` | `string \| string[]` | `json` | 输出格式 |
| `quiet` | `boolean` | `false` | 关闭控制台日志 |
| `sanitize` | `boolean` | `false` | 敏感数据替换为占位符 |
| `sanitizeRules` | `string` | — | 自定义清理规则文件 |
| `keepLineBreaks` | `boolean` | `false` | 保留原始换行 |
| `useStructTree` | `boolean` | `false` | 使用 PDF 结构树，优先于 `--hybrid` |
| `tableMethod` | `string` | `"default"` | `default` 或 `cluster` |
| `readingOrder` | `string` | `"xycut"` | `off` 或 `xycut` |
| `markdownPageSeparator` | `string` | — | Markdown 分页符 |
| `markdownWithHtml` | `boolean` | `false` | 在 Markdown 中允许 HTML |
| `imageOutput` | `string` | `"external"` | `off`、`embedded`、`external` |
| `pages` | `string` | 全部 | 指定页面 |
| `detectStrikethrough` | `boolean` | `false` | 检测删除线（实验性） |
| `hybrid` | `string` | `"off"` | 混合后端 |
| `hybridMode` | `string` | `"auto"` | `auto` 或 `full` |
| `hybridUrl` | `string` | — | 后端地址 |
| `hybridTimeout` | `string` | `"0"` | 请求超时（毫秒） |
| `hybridChunkSize` | `string` | `"50"` | 单次请求最大页数 |
| `hybridFallback` | `boolean` | `false` | 后端出错时回退 Java |
| `toStdout` | `boolean` | `false` | 输出到标准输出 |
| `threads` | `string` | `"1"` | 每页线程数（实验性） |
| `hybridTriageLog` | `boolean` | `false` | 输出每页的路由决策到 `triage/<name>.json` |
| `filterHiddenText` | `string` | `"off"` | 渲染后过滤隐藏文本（开销较大） |

完整选项见[上游 Node.js 选项参考](https://opendataloader.org/docs/reference/node-convert-options)。

### 从内存中的字节转换

```typescript
import { convertBytes } from "@opendataloader/pdf";

const markdown = await convertBytes(pdfBuffer); // format: 'markdown'（默认）
const jsonText = await convertBytes(pdfBuffer, { format: "json", pages: "1-3" });
```

## CLI 用法

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
npx @opendataloader/pdf file1.pdf file2.pdf folder/ \
  -o output/ \
  -f json,html,pdf,markdown
```

## 下一步

- 下游解析需要字段说明：[JSON 架构](#/docs/json-schema)
- 复杂表格与扫描件：[混合模式](#/docs/hybrid-mode)
