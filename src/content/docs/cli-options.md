# CLI 选项

本页列出 `opendataloader-pdf` 的常用命令行选项。完整且最新的列表见[上游 CLI 参考](https://opendataloader.org/docs/reference/cli-options)。

## 基础选项

| 选项 | 简写 | 类型 | 默认值 | 说明 |
|------|------|------|--------|------|
| `--output-dir` | `-o` | string | 输入文件所在目录 | 输出目录 |
| `--password` | `-p` | string | — | 加密 PDF 的密码 |
| `--format` | `-f` | string | `json` | 逗号分隔：`json`、`text`、`html`、`pdf`、`markdown`、`tagged-pdf` |
| `--quiet` | `-q` | boolean | `false` | 关闭控制台日志 |
| `--replace-invalid-chars` | — | string | `" "` | 无效/无法识别字符的替换字符 |

## 布局与输出

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `--table-method` | string | `"default"` | `default`（基于边框）或 `cluster`（边框 + 聚类） |
| `--reading-order` | string | `"xycut"` | `off` 或 `xycut` |
| `--use-struct-tree` | boolean | `false` | 使用标签 PDF 的结构树，优先于 `--hybrid` |
| `--markdown-page-separator` | string | — | Markdown 分页符，支持 `%page-number%` |
| `--markdown-with-html` | boolean | `false` | 在 Markdown 中允许 HTML（隐含 `--format markdown`） |
| `--text-page-separator` | string | — | 文本输出的分页符 |
| `--html-page-separator` | string | — | HTML 输出的分页符 |
| `--image-output` | string | `"external"` | `off`、`embedded`（Base64）、`external` |
| `--image-format` | string | `"png"` | `png` 或 `jpeg` |
| `--image-dir` | string | — | 外部图片目录（配合 `--image-output external`） |
| `--image-resolution` | string | `144.0` | 图像渲染 DPI |
| `--pages` | string | 全部 | 指定页面，如 `"1,3,5-7"` |
| `--include-header-footer` | boolean | `false` | 保留页眉页脚 |
| `--include-links` | boolean | `false` | 在 Markdown/HTML 中输出 URI 链接 |
| `--detect-strikethrough` | boolean | `false` | 检测删除线（实验性） |

## 混合模式

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `--hybrid` | string | `"off"` | `off` 或 `docling-fast` |
| `--hybrid-mode` | string | `"auto"` | `auto` 或 `full` |
| `--hybrid-url` | string | — | 后端服务器地址 |
| `--hybrid-timeout` | string | `"0"` | 请求超时（毫秒） |
| `--hybrid-availability-timeout` | string | `"3000"` | 可用性检查连接与等待时间（毫秒） |
| `--hybrid-chunk-size` | string | `"50"` | 单次请求最大页数 |
| `--hybrid-fallback` | boolean | `false` | 后端出错时回退到 Java |

## 安全与清理

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `--content-safety-off` | string | — | 关闭指定过滤器（`hidden-text`、`off-page`、`tiny`、`hidden-ocg`、`all`） |
| `--sanitize` | boolean | `false` | 把邮箱、电话、IP、信用卡、URL 替换为占位符 |
| `--sanitize-rules` | string | — | 自定义清理规则 JSON 文件 |

## 性能

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `--threads` | string | `"1"` | 每页处理线程数（实验性，仅原生 Java 管道） |
| `--space-ratio` | string | `0.17` | 自动插入空格的阈值系数 |

## 示例

### 基础转换

```bash
opendataloader-pdf document.pdf -o ./output -f json,markdown
```

### 转换整个文件夹

```bash
opendataloader-pdf ./pdf-folder -o ./output -f json
```

### 图片保存为外部文件

```bash
opendataloader-pdf document.pdf -f markdown --image-output external
```

### 添加分页符

```bash
opendataloader-pdf document.pdf -f markdown --markdown-page-separator "--- Page %page-number% ---"
```

### 加密 PDF

```bash
opendataloader-pdf encrypted.pdf -p mypassword -o ./output
```

### 生成标签 PDF

```bash
opendataloader-pdf --format tagged-pdf file1.pdf folder/
```
