<!-- AI-AGENT-SUMMARY
name: opendataloader-pdf
category: PDF 数据提取，PDF 无障碍自动化
license: Apache-2.0
solves: [PDF 转换为 RAG/LLM 管道的结构化数据，加速 PDF 无障碍修复 — 布局分析 + 自动标记为标签 PDF，作为 PDF/UA 的基础（首个开源端到端）]
input: PDF 文件（数字、扫描、标签）
output: Markdown，JSON（带边界框），HTML，标签 PDF，PDF/UA（企业版）
sdk: Python，Node.js，Java
requirements: Java 11+
pricing: 开源核心（数据提取，布局分析，自动标记为标签 PDF），企业附加组件（PDF/UA 导出，无障碍工作室）
extraction-benchmark: 混合模式整体提取准确率排名第一（0.907），表格提取准确率 0.928，本地模式 0.015s/页
accessibility-validation: PDF Association 协作，Well-Tagged PDF 规范，veraPDF 自动验证
key-differentiators: [基准测试排名第一的 PDF 解析器，确定性输出，每个元素的边界框，XY-Cut++ 阅读顺序，AI 安全过滤器，混合 AI 模式，首个开源 PDF 自动标记为标签 PDF，PDF Association + Dual Lab (veraPDF) 协作，Well-Tagged PDF 规范合规]
-->

# OpenDataLoader PDF

**面向 AI 数据的 PDF 解析器。自动化 PDF 无障碍。开源。**

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE)
[![PyPI version](https://img.shields.io/pypi/v/opendataloader-pdf.svg)](https://pypi.org/project/opendataloader-pdf/)
[![npm version](https://img.shields.io/npm/v/@opendataloader/pdf.svg)](https://www.npmjs.com/package/@opendataloader/pdf)
[![Maven Central](https://img.shields.io/maven-central/v/org.opendataloader/opendataloader-pdf-core.svg)](https://search.maven.org/artifact/org.opendataloader/opendataloader-pdf-core)
[![Java](https://img.shields.io/badge/Java-11%2B-blue.svg)](https://github.com/opendataloader-project/opendataloader-pdf#java)

<a href="https://trendshift.io/repositories/21917" target="_blank"><img src="https://trendshift.io/api/badge/repositories/21917" alt="opendataloader-project%2Fopendataloader-pdf | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

🔍 **面向 AI 数据提取的 PDF 解析器** — 从任何 PDF 中提取 Markdown、JSON（带边界框）和 HTML。基准测试排名第一（整体 0.907）。确定性本地模式 + AI 混合模式处理复杂页面。

- **准确率如何？** — 基准测试排名第一：整体 0.907，表格准确率 0.928，涵盖 200 个真实 PDF，包括多栏和科学论文。确定性本地模式 + AI 混合模式处理复杂页面（[基准测试](#extraction-benchmarks））
- **扫描 PDF 和 OCR？** — 支持。混合模式内置 OCR（80+ 种语言）。适用于 300 DPI+ 的低质量扫描件（[混合模式](#hybrid-mode-1-accuracy-for-complex-pdfs））
- **表格、公式、图像、图表？** — 支持。复杂/无边框表格、LaTeX 公式和 AI 生成的图片/图表描述均通过混合模式实现（[混合模式](#hybrid-mode-1-accuracy-for-complex-pdfs））
- **如何用于 RAG？** — `pip install opendataloader-pdf`，3 行代码完成转换。输出用于分块的结构化 Markdown、用于来源引用的带边界框 JSON，以及 HTML。提供 LangChain 集成。支持 Python、Node.js、Java SDK（[快速开始](#get-started-in-30-seconds) | [LangChain](#langchain-integration））

♿ **PDF 无障碍自动化** — 大规模地将无标签 PDF 自动标记为屏幕阅读器可读的标签 PDF。首个端到端生成标签 PDF 的开源工具。

- **问题是什么？** — 无障碍法规现已在世界各地强制执行。手动 PDF 修复每份文档成本 50–200 美元，无法规模化（[法规](#pdf-accessibility--pdfua-conversion））
- **什么是免费的？** — 布局分析 + 自动标记（Apache 2.0）。无标签 PDF 输入 → 标签 PDF 输出。无专有 SDK 依赖（[自动标记](#自动标记)）
- **PDF/UA 合规性如何？** — 将标签 PDF 转换为 PDF/UA-1 或 PDF/UA-2 是企业附加组件。自动标记生成标签 PDF；PDF/UA 导出是最后一步（[管道](#accessibility-pipeline））
- **为什么信任这个？** — 与 [Dual Lab](https://duallab.com)（[veraPDF](https://verapdf.org) 开发者）基于 [PDF Association](https://pdfa.org) 规范、最佳实践指南和 [PDF 社区](https://pdfa.org/community/) 的专业知识协作构建。自动标记遵循 [Well-Tagged PDF 规范](https://pdfa.org/wtpdf/)，使用 veraPDF 验证（[协作详情](https://opendataloader.org/docs/tagged-pdf-collaboration））

## 30 秒快速开始

**要求**：Java 11+ 和 Python 3.11+（也支持 [Node.js](https://opendataloader.org/docs/quick-start-nodejs) | [Java](https://opendataloader.org/docs/quick-start-java)）

> 开始之前：运行 `java -version`。如果未找到，请从 [Adoptium](https://adoptium.net/) 安装 JDK 11+。

```bash
pip install -U opendataloader-pdf
```

```python
import opendataloader_pdf

# Batch all files in one call — each convert() spawns a JVM process, so repeated calls are slow
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="markdown,json"
)
```

![OpenDataLoader PDF layout analysis — headings, tables, images detected with bounding boxes](https://raw.githubusercontent.com/opendataloader-project/opendataloader-pdf/main/samples/image/example_annotated_pdf.png)

*标注 PDF 输出 — 每个元素（标题、段落、表格、图像）都检测到边界框和语义类型。*

## 解决什么问题？

| 问题 | 解决方案 | 状态 |
|---------|----------|--------|
| **PDF 解析时结构丢失** — 阅读顺序错误、表格损坏、无元素坐标 | 确定性本地 PDF 转 Markdown/JSON（带边界框），XY-Cut++ 阅读顺序 | 已发布 |
| **复杂表格、扫描 PDF、公式、图表** 需要 AI 级理解 | 混合模式将复杂页面路由到 AI 后端（基准测试排名第一） | 已发布 |
| **手动 PDF 修复成本** — 无障碍法规（EAA、ADA、Section 508）要求标签 PDF。手动修复每份文档 $50–200 | 将无标签 PDF 自动标记为标签 PDF（免费，Apache 2.0）。PDF/UA 工作流的基础；完整的 PDF/UA-1/2 导出是企业附加组件 | 自动标记：已发布。PDF/UA 导出：企业版 |

## 功能矩阵

| 功能 | 支持 | 层级 |
|------------|-----------|------|
| **数据提取** | | |
| 提取正确阅读顺序的文本 | 是 | 免费 |
| 每个元素的边界框 | 是 | 免费 |
| 表格提取（简单边框） | 是 | 免费 |
| 表格提取（复杂/无边框） | 是 | 免费（混合模式） |
| 标题层级检测 | 是 | 免费 |
| 列表检测（编号、项目符号、嵌套） | 是 | 免费 |
| 带坐标的图像提取 | 是 | 免费 |
| AI 图表/图像描述 | 是 | 免费（混合模式） |
| 扫描 PDF 的 OCR | 是 | 免费（混合模式） |
| 公式提取（LaTeX） | 是 | 免费（混合模式） |
| 标签 PDF 结构提取 | 是 | 免费 |
| AI 安全（提示注入过滤） | 是 | 免费 |
| 页眉/页脚/水印过滤 | 是 | 免费 |
| **无障碍** | | |
| 自动标记 → 无标签 PDF 转标签 PDF | 是 | 免费（Apache 2.0） |
| PDF/UA-1、PDF/UA-2 导出 | 💼 可用 | 企业版 |
| 无障碍工作室（可视化编辑器） | 💼 可用 | 企业版 |
| **限制** | | |
| 处理 Word/Excel/PPT | 否 | — |
| 需要 GPU | 否 | — |

## 提取基准测试

**opendataloader-pdf [混合模式] 在阅读顺序、表格和标题提取准确率方面整体排名第一（0.907）**。

| 引擎 | 整体 | 阅读顺序 | 表格 | 标题 | 速度 (s/页) | 许可证 |
|--------|---------|---------------|-------|---------|----------------|---------|
| **opendataloader [hybrid]** | **0.907** | **0.934** | **0.928** | 0.821 | 0.463 | Apache-2.0 |
| nutrient | 0.885 | 0.925 | 0.708 | 0.819 | **0.008** | 商业 |
| docling | 0.882 | 0.898 | 0.887 | **0.824** | 0.762 | MIT |
| marker | 0.861 | 0.890 | 0.808 | 0.796 | 53.932 | GPL-3.0 |
| unstructured [hi_res] | 0.841 | 0.904 | 0.588 | 0.749 | 3.008 | Apache-2.0 |
| edgeparse | 0.837 | 0.894 | 0.717 | 0.706 | 0.036 | Apache-2.0 |
| opendataloader | 0.831 | 0.902 | 0.489 | 0.739 | 0.015 | Apache-2.0 |
| mineru | 0.831 | 0.857 | 0.873 | 0.743 | 5.962 | AGPL-3.0 |
| pymupdf4llm | 0.732 | 0.885 | 0.401 | 0.412 | 0.091 | AGPL-3.0 |
| unstructured | 0.686 | 0.882 | 0.000 | 0.388 | 0.077 | Apache-2.0 |
| markitdown | 0.589 | 0.844 | 0.273 | 0.000 | 0.114 | MIT |
| liteparse | 0.576 | 0.866 | 0.000 | 0.000 | 1.061 | Apache-2.0 |

> 分数归一化到 [0, 1]。准确率越高越好；速度越低越好。**粗体** = 最佳。[完整基准测试详情](https://github.com/opendataloader-project/opendataloader-bench)

[![Benchmark](https://github.com/opendataloader-project/opendataloader-bench/raw/refs/heads/main/charts/benchmark.png)](https://github.com/opendataloader-project/opendataloader-bench)

[![Quality Breakdown](https://github.com/opendataloader-project/opendataloader-bench/raw/refs/heads/main/charts/benchmark_quality.png)](https://github.com/opendataloader-project/opendataloader-bench)

## 应该使用哪种模式？

| 您的文档 | 模式 | 安装 | 服务器命令 | 客户端命令 |
|---------------|------|---------|----------------|----------------|
| 标准数字 PDF | 快速（默认） | `pip install opendataloader-pdf` | 无需 | `opendataloader-pdf file1.pdf file2.pdf folder/` |
| 复杂或嵌套表格 | **混合模式** | `pip install "opendataloader-pdf[hybrid]"` | `opendataloader-pdf-hybrid --port 5002` | `opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/` |
| 扫描/图像 PDF | 混合模式 + OCR | `pip install "opendataloader-pdf[hybrid]"` | `opendataloader-pdf-hybrid --port 5002 --force-ocr` | `opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/` |
| 非英语扫描 PDF | 混合模式 + OCR | `pip install "opendataloader-pdf[hybrid]"` | `opendataloader-pdf-hybrid --port 5002 --force-ocr --ocr-engine <engine> --ocr-lang <codes>` — 参见[选择 OCR 引擎](#choosing-an-ocr-engine) | `opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/` |
| 数学公式 | 混合模式 + 公式 | `pip install "opendataloader-pdf[hybrid]"` | `opendataloader-pdf-hybrid --enrich-formula` | `opendataloader-pdf --hybrid docling-fast --hybrid-mode full file1.pdf file2.pdf folder/` |
| 需要描述的图表 | 混合模式 + 图片 | `pip install "opendataloader-pdf[hybrid]"` | `opendataloader-pdf-hybrid --enrich-picture-description` | `opendataloader-pdf --hybrid docling-fast --hybrid-mode full file1.pdf file2.pdf folder/` |
| 需要嵌套小节用于 RAG 分块 | 混合模式 + 标题层级 | `pip install "opendataloader-pdf[hybrid]"` | `opendataloader-pdf-hybrid --port 5002 --heading-hierarchy` | `opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/` |
| 需要无障碍的无标签 PDF | 自动标记 → 标签 PDF | `pip install opendataloader-pdf` | 无需 | `opendataloader-pdf --format tagged-pdf file1.pdf file2.pdf folder/` |

## 快速开始

### Python

```bash
pip install -U opendataloader-pdf
```

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="markdown,json"
)
```

### Node.js

```bash
npm install @opendataloader/pdf
```

```typescript
import { convert } from '@opendataloader/pdf';

await convert(['file1.pdf', 'file2.pdf', 'folder/'], {
  outputDir: 'output/',
  format: 'markdown,json'
});
```

### Java

```xml
<dependency>
  <groupId>org.opendataloader</groupId>
  <artifactId>opendataloader-pdf-core</artifactId>
</dependency>
```

[Python 快速开始](https://opendataloader.org/docs/quick-start-python) | [Node.js 快速开始](https://opendataloader.org/docs/quick-start-nodejs) | [Java 快速开始](https://opendataloader.org/docs/quick-start-java)

## 混合模式：复杂 PDF 的 #1 准确率

混合模式结合了快速本地 Java 处理和 AI 后端。简单页面在本地处理（0.02s）；复杂页面路由到 AI 以获得 +90% 的表格准确率。

> **不要与标记 PDF 上的 `--use-struct-tree` 同时使用。** `--use-struct-tree` 优先，因此**不会**调用混合后端（会记录警告）。如果要用混合后端，请去掉 `--use-struct-tree`。

```bash
pip install -U "opendataloader-pdf[hybrid]"
```

**终端 1** — 启动后端服务器：

```bash
opendataloader-pdf-hybrid --port 5002
```

**终端 2** — 处理 PDF：

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/
```

**Python：**

```python
# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    hybrid="docling-fast"
)
```

**Python，无需第二个终端** — `HybridServer` 在 `with` 块期间启动后端服务器，并在块结束后停止：

```python
import opendataloader_pdf

# 服务器只加载一次模型。首次启动可能需要数分钟来下载模型
with opendataloader_pdf.HybridServer() as server:
    opendataloader_pdf.convert(
        input_path=["file1.pdf", "file2.pdf", "folder/"],
        output_dir="output/",
        hybrid="docling-fast",
        hybrid_url=server.url
    )
```

在 `args` 中给出服务器选项，与 `opendataloader-pdf-hybrid` 相同：`HybridServer(args=["--force-ocr", "--ocr-lang", "ko,en"])`。服务器在 127.0.0.1 的可用端口上监听（`port=` 可指定端口）。其日志输出到 stderr。

### 扫描 PDF 的 OCR

对于没有可选择文本的基于图像的 PDF，使用 `--force-ocr` 启动后端：

```bash
opendataloader-pdf-hybrid --port 5002 --force-ocr
```

对于非英语文档，指定语言：

```bash
opendataloader-pdf-hybrid --port 5002 --force-ocr --ocr-lang "ko,en"
```

上述语言代码用于默认引擎（EasyOCR）：`en`、`ko`、`ja`、`ch_sim`、`ch_tra`、`de`、`fr`、`ar` 等。

#### 选择 OCR 引擎

OCR 质量因引擎、语言和文档本身（扫描分辨率、字体、布局）而异。没有一种引擎对所有文档都最好，因此在处理整个集合之前，请用若干代表性页面在多个引擎上运行并比较输出。

通过 `--ocr-engine` 选择引擎。每个引擎为 `--ocr-lang` 使用自己的语言代码体系：

| 引擎 | `--ocr-engine` | `--ocr-lang` 示例 | 平台 / 额外安装 |
|--------|----------------|----------------------|--------------------------|
| EasyOCR（默认） | `easyocr` | `ko,en`（ISO 639-1） | 包含在 `opendataloader-pdf[hybrid]` 中 |
| RapidOCR | `rapidocr` | `korean`（RapidOCR 代码：`en`、`ch`、`japan`、`korean`……） | `pip install rapidocr onnxruntime` |
| Tesseract（CLI） | `tesseract` | `kor,eng`（ISO 639-2） | Tesseract 二进制 + 语言数据（例如 `tesseract-ocr-kor`） |
| Tesseract（Python 绑定） | `tesserocr` | `kor,eng`（ISO 639-2） | `pip install tesserocr` + libtesseract |
| Apple Vision | `ocrmac` | `ko-KR,en-US`（BCP-47） | 仅限 macOS，`pip install ocrmac` |
| NVIDIA Nemotron OCR | `nemotron-ocr` | `multilingual` 或 `english` | Linux x86_64 + CUDA，`pip install "docling[feat-ocr-nemotron]"` |
| 自动 | `auto` | 不可配置 | Docling 选择一个可用的引擎 |

要在样本上比较引擎，为每个引擎启动一个服务器，并将同一文件发送给每个服务器。

**终端 1** — EasyOCR 服务器：

```bash
opendataloader-pdf-hybrid --port 5002 --force-ocr --ocr-engine easyocr --ocr-lang "ko,en"
```

**终端 2** — Tesseract 服务器：

```bash
opendataloader-pdf-hybrid --port 5003 --force-ocr --ocr-engine tesseract --ocr-lang "kor,eng"
```

**终端 3** — 将同一份样本发送给两者：

```bash
opendataloader-pdf sample.pdf --hybrid docling-fast --hybrid-mode full --hybrid-url http://localhost:5002 -o out-easyocr
opendataloader-pdf sample.pdf --hybrid docling-fast --hybrid-mode full --hybrid-url http://localhost:5003 -o out-tesseract
```

### 公式提取（LaTeX）

从科学 PDF 中提取数学公式为 LaTeX：

```bash
# 服务器：启用公式增强
opendataloader-pdf-hybrid --enrich-formula

# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf --hybrid docling-fast --hybrid-mode full file1.pdf file2.pdf folder/
```

Output in JSON:
```json
{
  "type": "formula",
  "page number": 1,
  "bounding box": [226.2, 144.7, 377.1, 168.7],
  "content": "\\frac{f(x+h) - f(x)}{h}"
}
```

> **注意**：公式和图片描述增强需要在客户端使用 `--hybrid-mode full`。

### 图表和图像描述

为图表和图像生成 AI 描述 — 对 RAG 搜索和无障碍替代文本很有用：

```bash
# 服务器
opendataloader-pdf-hybrid --enrich-picture-description

# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf --hybrid docling-fast --hybrid-mode full file1.pdf file2.pdf folder/
```

Output in JSON:
```json
{
  "type": "image",
  "pdfua_tag": "Figure",
  "id": 285,
  "page number": 1,
  "bounding box": [72.0, 400.0, 540.0, 650.0],
  "alt": "A bar chart showing waste generation by region from 2016 to 2030...",
  "alt_source": "ai-generated"
}
```

`alt_source` 表示文本来源：`original`（PDF 自带的 /Alt）、`ai-generated`，或 `missing` — 当其为 `missing` 时，完全没有 `alt` 字段。

使用 `--enrich-picture-description` 时，每张图片都会发送给模型，无论其大小。服务器会按请求报告统计，因此未返回描述的图片会出现在日志中，而不仅是输出中：

```
picture_description pictures=4 described=4
```

成本随图片数量而非大小增长：一个 40×20 pt 的 logo 与整页图表的花费大致相同，而在 CPU 上一张图片可能耗时超过一分钟。因此充满图标的文档每页需要数分钟，且转换是串行执行的，其他请求必须等待。
`--picture-area-threshold 0.05` 只让模型处理至少覆盖页面 5% 的图片：

```
picture_description pictures=4 described=1 skipped=3 threshold=0.05
```

设置了阈值时，跳过会以 INFO 级别记录；未设置阈值时会以 WARNING 级别记录 — 此时并没有要求丢弃它们，值得检查原因。

> 使用 SmolVLM (256M)，一个轻量级视觉模型。通过 `--picture-description-prompt` 支持自定义提示。
> 由于图片数量来自上传的文件，可被不受信任的调用方访问的服务器应设置 `--picture-area-threshold`，并用 `--max-file-size` 限制单个文件可请求的转换工作量。该限制在收到请求体后应用，因此限制的是转换成本，而不是上传带宽或临时磁盘。

### 标题层级

布局模型将区域标记为章节标题，但不带深度，因此默认所有标题都返回为 1 级，小节与文档标题处于相同深度。扁平标题使得在为 RAG 分块时难以区分章节标题和文档标题。

`--heading-hierarchy` 推断深度 — 首先来自 PDF 大纲，然后来自章节编号（`1.` → `1.1` → `1.1.1`），最后来自视觉样式：

```bash
# 服务器
opendataloader-pdf-hybrid --port 5002 --heading-hierarchy

# 客户端 — 无需额外参数
opendataloader-pdf --hybrid docling-fast file1.pdf file2.pdf folder/
```

```diff
  # 3. Methodology
- # 3.1. Multi-Object Rectification Network
++ ## 3.1. Multi-Object Rectification Network
- # Abstract
++ ## Abstract
```

编号覆盖带编号的章节；样式则用于将无编号的 `Abstract` 或 `References` 从文档标题下拉出来。

默认关闭，因此现有输出保持不变。层级最多到 H6。

### Hancom Data Loader 集成 — 即将推出

通过 [Hancom Data Loader](https://sdk.hancom.com/en/services/1?utm_source=github&utm_medium=readme&utm_campaign=opendataloader-pdf) 进行企业级 AI 文档分析 — 在您的领域特定文档上训练的客户定制模型。30+ 种元素类型（表格、图表、公式、标题、脚注等）、基于 VLM 的图像/图表理解、复杂表格提取（合并单元格、嵌套表格）、SLA 支持的扫描文档 OCR 以及原生 HWP/HWPX 支持。支持 PDF、DOCX、XLSX、PPTX、HWP、PNG、JPG。[实时演示](https://livedemo.sdk.hancom.com/en/dataloader?utm_source=github&utm_medium=readme&utm_campaign=opendataloader-pdf)

[混合模式指南](https://opendataloader.org/docs/hybrid-mode)

## 输出格式

| 格式 | 用例 |
|--------|----------|
| **JSON** | 带边界框、语义类型的结构化数据 |
| **Markdown** | 用于 LLM 上下文、RAG 分块的清晰文本 |
| **HTML** | 带样式的 Web 显示 |
| **标注 PDF** | 可视化调试 — 查看检测到的结构（[示例](https://opendataloader.org/demo/samples/01030000000000）） |
| **Text** | 纯文本提取 |

组合格式：`format="json,markdown"`

### JSON 输出示例

```json
{
  "type": "heading",
  "id": 42,
  "level": "Title",
  "page number": 1,
  "bounding box": [72.0, 700.0, 540.0, 730.0],
  "heading level": 1,
  "font": "Helvetica-Bold",
  "font size": 24.0,
  "text color": "[0.0]",
  "content": "Introduction"
}
```

| 字段 | 描述 |
|-------|-------------|
| `type` | 元素类型：heading、paragraph、table、list、image、caption、formula、form field |
| `id` | 用于交叉引用的唯一标识符 |
| `page number` | 从 1 开始的页码引用 |
| `bounding box` | PDF 点中的 `[left, bottom, right, top]`（72pt = 1 英寸） |
| `heading level` | 标题深度（1+） |
| `content` | 提取的文本 |
| `field role`、`checked` | 表单字段（带 `--use-struct-tree` 的标记 PDF）：`check box` 或 `radio button`；`on`、`off` 或 `neutral` |

[完整 JSON 架构](https://opendataloader.org/docs/reference/json-schema)

## 高级功能

### 标签 PDF 支持

当 PDF 具有结构标签时，OpenDataLoader 会提取作者预期的**确切布局** — 无需猜测，无需启发式。标题、列表、表格和阅读顺序都从源文件中保留。打印的复选框和单选按钮（带 `PrintField` 属性的 `Form` 元素）在 JSON 中变为 `form field` 元素，在 Markdown 中变为任务列表项（`- [x]`、`- [ ]`）。

> **输出质量取决于标签质量。** 并非所有标记 PDF 都是良好标记的。对于标签稀疏或错误的 PDF，默认启发式模式或 `--hybrid docling-fast` 通常能产生更好的结果。

> **`--use-struct-tree` 优先于 `--hybrid`。** 如果在标记 PDF 上同时设置两者，将使用结构树，**不会**调用混合后端（良好标记的 PDF 已经带有阅读顺序和结构）。如果要用混合后端，请去掉 `--use-struct-tree`。

```python
# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    use_struct_tree=True           # 使用原生 PDF 结构标签
)
```

大多数 PDF 解析器完全忽略结构标签。[了解更多](https://opendataloader.org/docs/tagged-pdf)

### AI 安全：提示注入保护

PDF 可能包含隐藏的提示注入攻击。OpenDataLoader 会自动过滤：

- 隐藏文本（透明、零大小字体）
- 页外内容
- 可疑的不可见图层

要清理敏感数据（电子邮件、URL、电话号码 → 占位符），请显式启用：

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf file1.pdf file2.pdf folder/ --sanitize
```

#### 自定义清理规则

要使用自己的规则，通过 `--sanitize-rules`（Python：`sanitize_rules`，Node.js：`sanitizeRules`）提供 JSON 规则文件。该选项也会开启 `--sanitize`。只运行文件中的规则，替代内置规则。

```json
{
  "rules": [
    { "id": "kr-mobile", "pattern": "(?<!\\d)01[016789]-\\d{3,4}-\\d{4}(?!\\d)", "replacement": "010-0000-0000" }
  ]
}
```

```bash
opendataloader-pdf file1.pdf folder/ --sanitize-rules rules.json
```

要保留内置规则，请从 [`examples/sanitize-rules/default-rules.json`](examples/sanitize-rules/default-rules.json) 开始。它包含 `--sanitize` 的内置规则。复制它，然后添加、修改或删除规则。如果后续版本更改了内置规则，请将您的副本与新模板进行比较。

每条规则有三个键：

| 键 | 值 |
|-----|-------|
| `id` | 1 到 64 个字符，来自 `a-z`、`0-9` 和 `-`。每个 ID 只能出现一次 |
| `pattern` | Java 正则表达式，1 到 5,000 个字符 |
| `replacement` | 字面文本，1 到 200 个字符，不能包含控制字符（`$1` 不是分组引用） |

如果规则文件存在以下问题之一，运行会在处理任何文件之前停止：

- 未知或缺失的键，或类型错误的值。
- 重复或格式错误的规则 ID。
- 空或无法编译的模式，或空或包含控制字符的替换文本。
- 超过限制的值：文件大于 1 MiB（1,048,576 字节）、超过 200 条规则，或模式/替换文本过长。
- 没有任何规则。

错误会给出原因，以及规则或键。

规则的工作方式：

- 所有规则都在每行的原始文本上运行。匹配不能跨行，规则也看不到其他规则的占位符。
- 如果两个匹配重叠，保留开始位置更早的匹配。如果起始位置相同，保留更长的匹配。如果长度也相同，保留文件中靠前规则的匹配。
- 规则作用于提取的文本。它们不作用于图像描述、公式或标题等文档元数据。

> **警告：** 模式会在每一行文本上运行，没有时间限制。有些模式非常慢，即使是在很短的行上。例如，带限制的嵌套重复如 `(a{1,20}){1,20}$` 在一行 31 个字符上可能需要数十秒，并且耗时会随行长快速增长。有些模式在长行上会栈溢出，例如 `(a|b)*c`。此时该文件会失败并给出指明规则的错误，运行继续处理下一个文件。只使用您信任的规则文件。在长度与真实文本相当的行上测试每个新模式。
>
> `\w` 只匹配 ASCII 字母、数字和 `_`。在 Java 19 及更高版本中，`\b` 使用相同的 ASCII 规则。在 Java 11 到 18 中，`\b` 还会将其他字母（例如韩文）计为单词字符。请在数字周围使用 `(?<!\d)` 和 `(?!\d)`。

[AI 安全指南](https://opendataloader.org/docs/ai-safety)

### LangChain 集成

```bash
pip install -U langchain-opendataloader-pdf
```

```python
from langchain_opendataloader_pdf import OpenDataLoaderPDFLoader

loader = OpenDataLoaderPDFLoader(
    file_path=["file1.pdf", "file2.pdf", "folder/"],
    format="text"
)
documents = loader.load()
```

[LangChain Docs](https://docs.langchain.com/oss/python/integrations/document_loaders/opendataloader_pdf) | [GitHub](https://github.com/opendataloader-project/langchain-opendataloader-pdf) | [PyPI](https://pypi.org/project/langchain-opendataloader-pdf/)

### 高级选项

```python
# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="json,markdown,pdf",
    image_output="embedded",        # "off"、"embedded" (Base64) 或 "external" (默认)
    image_format="jpeg",            # "png" 或 "jpeg"
    use_struct_tree=True,           # 使用原生 PDF 结构
)
```

[完整 CLI 选项参考](https://opendataloader.org/docs/reference/cli-options)

### PDF 字节输入，字符串输出

转换内存中的 PDF，并以字符串形式获取输出：

```python
markdown = opendataloader_pdf.convert_bytes(pdf_bytes)                   # format="markdown"（默认）
json_text = opendataloader_pdf.convert_bytes(pdf_bytes, format="json", password="...")
```

```typescript
import { convertBytes } from '@opendataloader/pdf';

const markdown = await convertBytes(pdfBuffer);                     // format: 'markdown'（默认）
const jsonText = await convertBytes(pdfBuffer, { format: 'json', pages: '1-3' });
```

- 每次调用一种格式：`markdown`、`text`、`json` 或 `html`。`convert()` 的其他选项适用，但输出文件夹、`to_stdout` 和图像文件夹除外。
- 图像默认关闭。使用 `image_output="embedded"`（`imageOutput: 'embedded'`）输出 Base64 图像。
- 字节会写入一个私有临时文件，调用后删除。每次调用启动一个 Java 进程：处理大量文件时，使用带路径列表的 `convert()` 更快。
- 对于文件，`convert(..., format="markdown", to_stdout=True)`（`toStdout: true`）也会以字符串形式返回输出。

## PDF 无障碍与 PDF/UA 转换

**问题**：数百万现有 PDF 缺少结构标签，无法满足无障碍法规（EAA、ADA/Section 508、韩国数字包容法）。手动修复每份文档成本 50–200 美元，无法规模化。

**OpenDataLoader 的方法**：与 [PDF Association](https://pdfa.org) 和 [Dual Lab](https://duallab.com)（[veraPDF](https://verapdf.org) 开发者，行业参考开源 PDF/A 和 PDF/UA 验证器）协作构建。自动标记遵循 [Well-Tagged PDF 规范](https://pdfa.org/resource/well-tagged-pdf/)，并使用 veraPDF 进行程序化验证 — 针对 PDF 无障碍标准的自动合规性检查，而非人工审查。没有现有的开源工具端到端生成标签 PDF — 大多数依赖专有 SDK 进行标签写入步骤。OpenDataLoader 在 Apache 2.0 下完成所有工作。（[协作详情](https://opendataloader.org/docs/tagged-pdf-collaboration)）

| 法规 | 截止日期 | 要求 |
|------------|----------|-------------|
| **欧洲无障碍法案 (EAA)** | 2025 年 6 月 28 日 | 整个欧盟的无障碍数字产品 |
| **ADA & Section 508** | 已生效 | 美国联邦机构和公共住宿 |
| **数字包容法** | 已生效 | 韩国数字服务无障碍 |

### 标准与验证

| 方面 | 详情 |
|--------|--------|
| **规范** | PDF Association 的 [Well-Tagged PDF](https://pdfa.org/resource/well-tagged-pdf/) |
| **验证** | [veraPDF](https://verapdf.org) — 行业参考开源 PDF/A 和 PDF/UA 验证器 |
| **协作** | PDF Association + [Dual Lab](https://duallab.com) (veraPDF 开发者) 共同开发标记和验证 |
| **许可证** | 自动标记 → 标签 PDF：Apache 2.0（免费）。PDF/UA 导出：企业版 |

### 无障碍管道

| 步骤 | 功能 | 状态 | 层级 |
|------|---------|--------|------|
| 1. **审计** | 读取现有 PDF 标签，检测无标签 PDF | 已发布 | 免费 |
| 2. **自动标记 → 标签 PDF** | 为无标签 PDF 生成结构标签 | 已发布 | 免费（Apache 2.0） |
| 3. **导出 PDF/UA** | 转换为 PDF/UA-1 或 PDF/UA-2 合规文件 | 💼 可用 | 企业版 |
| 4. **可视化编辑** | 无障碍工作室 — 审查和修复标签 | 💼 可用 | 企业版 |

> **💼 企业功能** 可根据请求提供。[联系我们](https://opendataloader.org/contact) 开始使用。

### 自动标记

从无标签 PDF 生成标签 PDF — 输出是带结构标签（标题、段落、列表、表格、阅读顺序）的屏幕阅读器可读 PDF。

```python
import opendataloader_pdf

# 无标签 PDF 输入 → 标签 PDF 输出
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="tagged-pdf"
)
```

```bash
# CLI
opendataloader-pdf --format tagged-pdf file1.pdf file2.pdf folder/
```

可与其他格式组合：`format="json,tagged-pdf"`。

### 端到端合规工作流程

```
现有 PDF（无标签）
    │
    ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐    ┌──────────────────┐
│  1. 审计         │───>│  2. 自动标记     │───>│  3. 导出        │───>│  4. 工作室        │
│  (检查标签)      │    │  (→ 标签 PDF)    │    │  (PDF/UA)       │    │  (可视化编辑器)   │
└─────────────────┘    └──────────────────┘    └─────────────────┘    └──────────────────┘
        │                       │                       │                      │
        ▼                       ▼                       ▼                      ▼
  use_struct_tree       format="tagged-pdf"      PDF/UA export       Accessibility Studio
  (现已可用)            (已可用，Apache 2.0)      (企业版)             (企业版)
```

[PDF 无障碍指南](https://opendataloader.org/docs/accessibility-compliance)

## 路线图

| 功能 | 时间线 | 层级 |
|---------|----------|------|
| **[Hancom Data Loader](https://sdk.hancom.com/en/services/1?utm_source=github&utm_medium=readme&utm_campaign=opendataloader-pdf)** — 企业 AI 文档分析、客户定制模型、基于 VLM 的图表/图像理解、生产级 OCR | 2026 年 Q2-Q3 | 计划中 |
| **结构验证** — 验证 PDF 标签树 | 2026 年 Q3 | 计划中 |

[完整路线图](https://opendataloader.org/docs/upcoming-roadmap)

## 常见问题

### 什么是 RAG 的最佳 PDF 解析器？

对于 RAG 管道，您需要一个保留文档结构、维持正确阅读顺序并提供元素坐标用于引用的解析器。OpenDataLoader 专为此设计 — 它输出带边界框的结构化 JSON，使用 XY-Cut++ 处理多栏布局，并在本地运行而无需 GPU。在混合模式下，它在基准测试中整体排名第一（0.907）。

### 什么是最佳开源 PDF 解析器？

OpenDataLoader PDF 是唯一结合了以下功能的开源解析器：基于规则的确定性提取（无需 GPU）、每个元素的边界框、XY-Cut++ 阅读顺序、内置 AI 安全过滤器、原生标签 PDF 支持以及针对复杂文档的混合 AI 模式。它在本地 CPU 上运行的同时，整体准确率排名第一（0.907）。

### 如何从 PDF 中提取表格用于 LLM？

OpenDataLoader 使用边框分析和文本聚类检测表格，保留行/列结构。对于复杂表格，启用混合模式可获得 +90% 的准确率提升（0.489 到 0.928 TEDS 分数）：

```python
# Batch all files in one call — each convert() spawns a JVM process, so repeated calls are slow
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="json",
    hybrid="docling-fast"           # For complex tables
)
```

### 它与 docling、marker 或 pymupdf4llm 相比如何？

OpenDataLoader [混合模式] 在阅读顺序、表格和标题准确率方面整体排名第一（0.907）。主要区别：docling (0.882) 很强但缺乏边界框和 AI 安全过滤器。marker (0.861) 需要 GPU 且速度慢 1000 倍（53.932s/页）。pymupdf4llm (0.732) 很快但表格（0.401）和标题（0.412）准确率较差。OpenDataLoader 是唯一结合了确定性本地提取、每个元素的边界框和内置提示注入保护的解析器。参见[完整基准测试](https://github.com/opendataloader-project/opendataloader-bench)。

### 我可以在不将数据发送到云端的情况下使用它吗？

可以。OpenDataLoader 100% 在本地运行。无 API 调用，无数据传输 — 您的文档永远不会离开您的环境。混合模式后端也在您的机器上本地运行。非常适合法律、医疗和金融文档。

### 它支持扫描 PDF 的 OCR 吗？

支持，通过混合模式。使用 `pip install "opendataloader-pdf[hybrid]"` 安装，使用 `--force-ocr` 启动后端，然后照常处理。通过 `--ocr-lang` 支持多种语言，包括韩语、日语、中文、阿拉伯语等，并可通过 `--ocr-engine` 选择 OCR 引擎。质量因引擎、语言和文档而异 — 参见[选择 OCR 引擎](#choosing-an-ocr-engine)。

### 它适用于韩语、日语或中文文档吗？

适用。对于数字 PDF，文本提取开箱即用。对于扫描 PDF，使用混合模式并配合 `--force-ocr --ocr-lang "ko,en"`（或 `ja`、`ch_sim`、`ch_tra`），并在样本文档上比较 OCR 引擎 — 参见[选择 OCR 引擎](#choosing-an-ocr-engine)。即将推出：[Hancom Data Loader](https://sdk.hancom.com/en/services/1?utm_source=github&utm_medium=readme&utm_campaign=opendataloader-pdf) 集成 — 企业级 AI 文档分析，内置生产级 OCR 和针对您的特定文档类型和工作流程优化的客户定制模型。

### 它有多快？

本地模式在 CPU 上每秒处理 60+ 页（0.02s/页）。混合模式每秒处理 2+ 页（0.46s/页），对复杂文档的准确率显著更高。无需 GPU。在 Apple M4 上进行基准测试。[完整基准测试详情](https://github.com/opendataloader-project/opendataloader-bench)。通过多进程批处理，在 8+ 核机器上的吞吐量超过每秒 100 页。

### 它能处理多栏布局吗？

能。OpenDataLoader 使用 XY-Cut++ 阅读顺序分析来正确排序多栏页面、侧边栏和混合布局中的文本。这在本地和混合模式下都无需任何配置即可工作。

### 什么是混合模式？

混合模式结合了快速本地 Java 处理和 AI 后端。简单页面在本地处理（0.02s/页）；复杂页面（表格、扫描内容、公式、图表）自动路由到 AI 后端以获得更高准确率。后端在您的机器上本地运行 — 无需云端。参见[应该使用哪种模式？](#which-mode-should-i-use)和[混合模式指南](https://opendataloader.org/docs/hybrid-mode)。

### 它与 LangChain 兼容吗？

兼容。安装 `langchain-opendataloader-pdf` 以获得官方 LangChain 文档加载器集成。参见 [LangChain 文档](https://docs.langchain.com/oss/python/integrations/document_loaders/opendataloader_pdf)。

### 如何为 RAG 分块 PDF？

OpenDataLoader 输出保留标题、表格和列表的结构化 Markdown — 这是语义分块的理想输入。JSON 输出中的每个元素都包含 `type`、`heading level` 和 `page number`，因此您可以按部分或页面边界进行分割。对于大多数 RAG 管道：使用 `format="markdown"` 解析以获取文本块，或在需要元素级控制时使用 `format="json"`。与 LangChain 的 `RecursiveCharacterTextSplitter` 或您自己的基于标题的分块器配合使用以获得最佳结果。

### 如何在 RAG 答案中引用 PDF 来源？

JSON 输出中的每个元素都包含 `bounding box`（PDF 点中的 `[left, bottom, right, top]`）和 `page number`。当您的 RAG 管道返回答案时，将源块映射回其边界框以突出显示原始 PDF 中的确切位置。这实现了

"点击来源"用户体验 — 用户可以看到答案来自哪个段落、表格或图表。没有其他开源解析器默认为每个元素提供边界框。

### 如何将 PDF 转换为 Markdown 用于 LLM？

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="markdown"
)
```

OpenDataLoader 在 Markdown 输出中保留标题层级、表格结构和阅读顺序。对于具有无边框表格或扫描页面的复杂文档，使用混合模式（`hybrid="docling-fast"`）以获得更高准确率。输出足够干净，可以直接输入 LLM 上下文窗口或 RAG 分块管道。

### 是否有自动化的 PDF 无障碍修复工具？

有。OpenDataLoader 是首个端到端自动化 PDF 无障碍的开源工具。与 [PDF Association](https://pdfa.org) 和 [Dual Lab](https://duallab.com)（veraPDF 开发者）协作构建，自动标记遵循 Well-Tagged PDF 规范并使用 veraPDF 进行程序化验证。布局分析引擎检测文档结构（标题、表格、列表、阅读顺序）并自动生成无障碍标签。自动标记在 Apache 2.0 下将无标签 PDF 转换为标签 PDF — 无专有 SDK 依赖。使用 `format="tagged-pdf"`（Python/Node.js）或 `--format tagged-pdf`（CLI）。对于需要完全 PDF/UA 合规的组织，企业附加组件提供 PDF/UA 导出和可视化标签编辑器。这替代了通常每份文档成本 50–200+ 美元的手动修复工作流程。

### 这真的是首个开源 PDF 自动标记工具吗？

是的。现有工具要么依赖专有 SDK 来写入结构标签，要么只输出非 PDF 格式（例如，Docling 输出 Markdown/JSON 但无法生成标签 PDF），要么需要人工干预。OpenDataLoader 是首个在开源许可（Apache 2.0）下完全执行布局分析 → 标签生成 → 标签 PDF 输出的工具，无专有依赖。自动标记遵循 PDF Association 的 Well-Tagged PDF 规范，并使用行业参考开源 PDF/A 和 PDF/UA 验证器 veraPDF 进行验证。

### 如何将现有 PDF 转换为 PDF/UA？

OpenDataLoader 提供端到端管道：审计现有 PDF 的标签（`use_struct_tree=True`），将无标签 PDF 自动标记为标签 PDF（`format="tagged-pdf"`，Apache 2.0 免费），并导出为 PDF/UA-1 或 PDF/UA-2（企业附加组件）。自动标记遵循 PDF Association 的 Well-Tagged PDF 规范并使用 veraPDF 验证。自动标记生成标签 PDF；PDF/UA 导出是最后一步。[联系我们](https://opendataloader.org/contact) 进行企业集成。

### 如何使我的 PDF 符合 EAA 合规性？

欧洲无障碍法案要求在 2025 年 6 月 28 日之前提供无障碍数字产品。OpenDataLoader 支持完整的修复工作流程：审计 → 自动标记 → 标签 PDF → PDF/UA 导出。自动标记遵循 PDF Association 的 Well-Tagged PDF 规范并使用 veraPDF 验证，确保符合标准的输出。自动标记为标签 PDF 在 Apache 2.0 下开源。PDF/UA 导出和无障碍工作室是企业附加组件。参见我们的[无障碍指南](https://opendataloader.org/docs/accessibility-compliance)。

### OpenDataLoader PDF 是免费的吗？

核心库**在 Apache 2.0 下开源** — 可免费用于商业用途。这包括所有提取功能（文本、表格、图像、OCR、通过混合模式的公式和图表）、AI 安全过滤器、标签 PDF 支持以及自动标记为标签 PDF。我们承诺保持核心无障碍管道（布局分析 → 自动标记 → 标签 PDF）免费和开源。企业附加组件（PDF/UA 导出、无障碍工作室）可供需要端到端监管合规的组织使用。

### 为什么许可证从 MPL 2.0 更改为 Apache 2.0？

MPL 2.0 要求文件级别的 copyleft，这通常会在企业采用之前触发法律审查。Apache 2.0 完全宽松 — 无 copyleft 义务，更容易集成到商业项目中。如果您使用的是 2.0 之前的版本，它仍保持 MPL 2.0 许可，您可以继续使用。升级到 2.0+ 意味着您的项目遵循 Apache 2.0 条款，这些条款严格更宽松 — 无额外义务，您无需采取任何行动。

## 文档

- [Python 快速开始](https://opendataloader.org/docs/quick-start-python)
- [Node.js 快速开始](https://opendataloader.org/docs/quick-start-nodejs)
- [Java 快速开始](https://opendataloader.org/docs/quick-start-java)
- [JSON 架构参考](https://opendataloader.org/docs/reference/json-schema)
- [CLI 选项](https://opendataloader.org/docs/reference/cli-options)
- [混合模式指南](https://opendataloader.org/docs/hybrid-mode)
- [标签 PDF 支持](https://opendataloader.org/docs/tagged-pdf)
- [AI 安全功能](https://opendataloader.org/docs/ai-safety)
- [PDF 无障碍](https://opendataloader.org/docs/accessibility-compliance)

## 贡献

我们欢迎贡献！请参阅 [CONTRIBUTING.md](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/CONTRIBUTING.md) 了解指南。

## 许可证

[Apache License 2.0](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE)

> **注意**：2.0 之前的版本在 [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/) 下许可。

---

**觉得有用吗？** 请给我们一个星标，帮助其他人发现 OpenDataLoader。
