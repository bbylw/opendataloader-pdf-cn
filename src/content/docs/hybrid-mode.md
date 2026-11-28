# 混合模式

把复杂的 PDF 页面路由到 AI 后端，处理 OCR、公式提取和图表描述，同时让简单页面保持快速本地处理。

## 概览

混合模式结合了本地 Java 处理的速度与 AI 后端的准确率。OpenDataLoader 不会把每一页都发送给 AI 服务，而是只把复杂页面（表格、扫描页）路由到后端，简单文本页仍在本地处理。

**效果**：表格准确率从 0.489 提升到 0.928（+90%），代价是可接受的耗时增长。

| 指标 | 仅 Java | 混合模式 | 提升 |
|------|---------|----------|------|
| 表格准确率（TEDS） | 0.489 | **0.928** | +90% |
| 标题准确率（MHS） | 0.739 | **0.821** | +11% |
| 阅读顺序（NID） | 0.902 | **0.934** | +4% |
| 速度 | 0.015s/文档 | 0.463s/文档 | 慢 31 倍 |

## 安装

```bash
pip install -U "opendataloader-pdf[hybrid]"
```

这会安装 docling 以及混合后端服务器等依赖。

## 快速开始

### CLI

终端 1 — 启动后端服务器：

```bash
opendataloader-pdf-hybrid --port 5002
```

终端 2 — 使用混合模式处理 PDF：

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/
```

### Python

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    hybrid="docling-fast"          # 把复杂页面路由到 AI 后端
)
```

### 无需第二个终端

`HybridServer` 在 `with` 块期间启动后端并在结束后停止：

```python
import opendataloader_pdf

# 服务器只加载一次模型。首次启动可能需要数分钟下载模型
with opendataloader_pdf.HybridServer() as server:
    opendataloader_pdf.convert(
        input_path=["file1.pdf", "file2.pdf", "folder/"],
        output_dir="output/",
        hybrid="docling-fast",
        hybrid_url=server.url
    )
```

服务器选项通过 `args` 传入：`HybridServer(args=["--force-ocr", "--ocr-lang", "ko,en"])`。

## 工作原理

```text
PDF 输入
   │
   ▼
┌─────────────────────────────┐
│         路由分析器           │  分析每页复杂度
└─────────────────────────────┘
    │                    │
    ▼                    ▼
┌─────────────┐    ┌─────────────────┐
│  JAVA 路径   │    │   后端路径       │
│  (0.015s)   │    │  (AI 处理)      │
│  简单文本页  │    │  复杂表格、扫描页 │
└─────────────┘    └─────────────────┘
    │                    │
    └────────┬───────────┘
             ▼
┌─────────────────────────────┐
│         结果合并器           │  按页面顺序合并结果
└─────────────────────────────┘
```

这是默认的 `--hybrid-mode auto`。`--hybrid-mode full` 会跳过路由，把所有页面送往后端；不启用 `--hybrid` 时所有页面都走本地 Java。

### 自动路由策略

| 设置 | 页面去向 |
|------|----------|
| 不启用混合模式 | 所有页面使用本地 Java 引擎，无外部调用，无需启动服务器 |
| `--hybrid-mode auto` | **默认**，逐页判断：简单页面本地处理，复杂页面送往后端 |
| `--hybrid-mode full` | 所有页面送往后端，完全跳过路由分析 |

路由分析器采用**保守策略**：不确定的页面会送往后端，以尽量减少漏检表格（假阴性）。

```bash
# 以下两条命令等价 — auto 是默认值
opendataloader-pdf --hybrid docling-fast file1.pdf folder/
opendataloader-pdf --hybrid docling-fast --hybrid-mode auto file1.pdf folder/

# 所有页面走后端
opendataloader-pdf --hybrid docling-fast --hybrid-mode full file1.pdf folder/
```

选择 `full` 的两个理由：

- **图表描述必须使用它** — 描述在后端生成，但只有在 `full` 模式下才会进入输出
- **你已经知道所有页面都需要后端** — 此时逐页分析没有意义

## 配置选项

| 选项 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `hybrid` | string | `"off"` | 后端名称：`off`、`docling-fast` |
| `hybrid_mode` | string | `"auto"` | `auto`（逐页判断）或 `full`（全部送后端） |
| `hybrid_url` | string | 自动 | 后端服务器地址 |
| `hybrid_timeout` | string | `"0"` | 请求超时（毫秒，0 表示使用后端默认值） |
| `hybrid_fallback` | bool | false | 后端出错时回退到 Java |

```python
opendataloader_pdf.convert(
    input_path=["file1.pdf", "folder/"],
    output_dir="output/",
    hybrid="docling-fast",
    hybrid_mode="auto",
    hybrid_url="http://localhost:5002",
    hybrid_timeout="60000",
    hybrid_fallback=True
)
```

## 支持的后端

| 后端 | 状态 | 说明 |
|------|------|------|
| `off` | 默认 | 仅 Java，无外部调用 |
| `docling-fast` | 可用 | 本地 docling-serve 后端 |
| `hancom` | 计划中 | Hancom Document AI |
| `azure` | 计划中 | Azure Document Intelligence |
| `google` | 计划中 | Google Document AI |

## 隐私与安全

- **本地优先** — 简单页面永远不会离开你的机器
- **本地后端** — 在自己机器上运行 docling-serve
- **回退** — 后端不可用时继续使用纯 Java 处理
- **无云依赖** — 默认配置不需要任何外部服务

## 扫描 PDF 与 OCR

对于没有可选择文本的扫描件，在启动后端时加上 `--force-ocr`：

```bash
opendataloader-pdf-hybrid --port 5002 --force-ocr
```

非英语文档需要指定语言。默认引擎 EasyOCR 使用 ISO 639-1 代码：

```bash
opendataloader-pdf-hybrid --port 5002 --force-ocr --ocr-lang "ko,en"
opendataloader-pdf-hybrid --port 5002 --force-ocr --ocr-lang "ar,en"
```

多种语言用逗号分隔。

### 选择 OCR 引擎

每个引擎使用自己的语言代码体系：

| 引擎 | 代码体系 | 示例 | 前置条件 |
|------|----------|------|----------|
| `easyocr` | ISO 639-1 | `ko,en` | 由 `opendataloader-pdf[hybrid]` 安装，默认 |
| `tesseract` | ISO 639-2 | `kor,eng` | `tesseract` 二进制 + 各语言 tessdata |
| `tesserocr` | ISO 639-2 | `kor,eng` | `tesserocr` 包 + tesseract tessdata |
| `rapidocr` | 英文名称 | `english,chinese` | `pip install rapidocr onnxruntime` |
| `ocrmac` | BCP-47 | `en-US` | 仅 macOS，`pip install ocrmac` |
| `auto` | — | — | 交由 docling 选择 |

> **前置条件检查**：服务器启动时会验证所选引擎。如果二进制或 Python 包缺失，会以退出码 2 结束，并在消息中说明需要安装什么。

### 停用 OCR

当 PDF 已带有可靠的内嵌文本时，OCR 可能从图表、截图等图像中重复提取文本。使用 `--no-ocr` 完全跳过 OCR：

```bash
opendataloader-pdf-hybrid --port 5002 --no-ocr
```

> **注意**：普通数字 PDF 不需要 `--force-ocr`，只对无法选择文本的扫描件使用。

## 图表与图像描述

为 PDF 中的图像和图表生成 AI 自然语言描述，使视觉内容在 RAG 管道中可搜索，也可用于无障碍替代文本。

> **重要**：客户端必须使用 `--hybrid-mode full`，否则后端虽然执行了增强，但描述不会进入输出。

```bash
# 终端 1
opendataloader-pdf-hybrid --port 5002 --enrich-picture-description

# 终端 2
opendataloader-pdf --hybrid docling-fast --hybrid-mode full file1.pdf folder/
```

自定义提示：

```bash
opendataloader-pdf-hybrid --enrich-picture-description \
  --picture-description-prompt "Describe this scientific figure in detail, including axis labels and data trends."
```

当处理大量小图标时，可用 `--picture-area-threshold 0.05` 只让模型处理至少覆盖页面 5% 的图片。

## 服务器选项

| 选项 | 说明 |
|------|------|
| `--port PORT` | 服务器端口（默认 5002） |
| `--host HOST` | 绑定地址（默认 0.0.0.0） |
| `--force-ocr` | 强制对所有页面做整页 OCR，与 `--no-ocr` 互斥 |
| `--no-ocr` | 完全停用 OCR，与 `--force-ocr` 互斥 |
| `--ocr-engine ENGINE` | `auto`、`easyocr`、`ocrmac`、`rapidocr`、`tesseract`、`tesserocr`（默认 `easyocr`） |
| `--ocr-lang LANG` | OCR 语言，逗号分隔，代码体系取决于引擎 |
| `--psm INT` | Tesseract 页面分割模式，仅对 `tesseract` / `tesserocr` 有效 |
| `--enrich-formula` | 启用公式增强（LaTeX 提取） |
| `--enrich-picture-description` | 启用图像描述 |
| `--heading-hierarchy` | 推断标题层级（H1–H6） |

## 故障排查

### 后端连接失败

```text
Error: Could not connect to hybrid backend at http://localhost:5002
```

先启动后端服务器：`opendataloader-pdf-hybrid`。

### 处理很慢

1. 检查后端服务器是否健康
2. 为大文档增大 `hybrid_timeout`
3. 确保后端有足够的 RAM 与 CPU

### 混合模式没有效果

```text
Warning: Both --use-struct-tree and --hybrid were set on a tagged PDF. The structure tree takes precedence, so the hybrid backend was NOT called.
```

在标签 PDF 上 `--use-struct-tree` 优先于 `--hybrid`。如果希望复杂页面走后端，请去掉 `--use-struct-tree`。
