# 常见问题

## 什么是 RAG 的最佳 PDF 解析器？

对于 RAG 管道，你需要一个保留文档结构、维持正确阅读顺序并提供元素坐标用于引用的解析器。OpenDataLoader 专为此设计 — 输出带边界框的结构化 JSON，使用 XY-Cut++ 处理多栏布局，本地运行无需 GPU。混合模式下基准测试整体排名第一（0.907）。

## 什么是最佳开源 PDF 解析器？

OpenDataLoader PDF 是唯一结合以下能力的开源解析器：基于规则的确定性提取（无需 GPU）、每个元素的边界框、XY-Cut++ 阅读顺序、内置 AI 安全过滤器、原生标签 PDF 支持，以及面向复杂文档的混合 AI 模式。它在本地 CPU 上运行时整体准确率排名第一（0.907）。

## 如何从 PDF 中提取表格用于 LLM？

OpenDataLoader 使用边框分析和文本聚类检测表格，保留行列结构。复杂表格启用混合模式可获得 +90% 准确率提升（0.489 → 0.928 TEDS）：

```python
opendataloader_pdf.convert(
    input_path=["file1.pdf", "folder/"],
    output_dir="output/",
    format="json",
    hybrid="docling-fast"     # 复杂表格
)
```

## 与 docling、marker 或 pymupdf4llm 相比如何？

OpenDataLoader [混合模式] 在阅读顺序、表格和标题准确率上整体排名第一（0.907）。docling（0.882）很强，但缺乏边界框和 AI 安全过滤器；marker（0.861）需要 GPU 且慢约 1000 倍（53.932s/页）；pymupdf4llm（0.732）很快，但表格（0.401）和标题（0.412）准确率较低。详见[基准测试](#/docs/benchmark)。

## 可以在不把数据发送到云端的情况下使用吗？

可以。OpenDataLoader 100% 本地运行，没有 API 调用，没有数据传输。混合模式后端也在你的机器上运行。非常适合法律、医疗和金融文档。

## 支持扫描 PDF 的 OCR 吗？

支持，通过混合模式。安装 `pip install "opendataloader-pdf[hybrid]"`，用 `--force-ocr` 启动后端，然后照常处理。通过 `--ocr-lang` 支持多种语言，并可通过 `--ocr-engine` 选择 EasyOCR、Tesseract、RapidOCR 等引擎。质量因引擎、语言和文档而异。

## 适用于韩语、日语或中文文档吗？

适用。数字 PDF 的文本提取开箱即用。扫描 PDF 使用混合模式配合 `--force-ocr --ocr-lang "ko,en"`（或 `ja`、`ch_sim`、`ch_tra`），并在样本文档上比较不同 OCR 引擎的结果。

## 它有多快？

本地模式在 CPU 上每秒处理 60+ 页（0.02s/页）。混合模式每秒 2+ 页（0.46s/页），复杂文档准确率显著更高。无需 GPU。通过多进程批处理，8 核以上机器吞吐量可超过 100 页/秒。

## 能处理多栏布局吗？

能。OpenDataLoader 使用 XY-Cut++ 阅读顺序分析，正确排序多栏页面、侧边栏和混合布局中的文本。本地和混合模式均无需配置即可工作。

## 什么是混合模式？

混合模式结合快速本地 Java 处理与 AI 后端。简单页面在本地处理（0.02s/页）；复杂页面（表格、扫描内容、公式、图表）自动路由到 AI 后端以获得更高准确率。后端在本地运行，无需云端。

## 与 LangChain 兼容吗？

兼容。安装 `langchain-opendataloader-pdf` 即可获得官方 LangChain 文档加载器集成。

## 如何为 RAG 分块 PDF？

OpenDataLoader 输出保留标题、表格和列表的结构化 Markdown，是语义分块的理想输入。JSON 输出中的每个元素都包含 `type`、`heading level` 和 `page number`，可以按章节或页面边界分割。需要元素级控制时使用 `format="json"`。

## 如何在 RAG 答案中引用 PDF 来源？

JSON 输出中的每个元素都包含 `bounding box`（`[left, bottom, right, top]`）和 `page number`。当 RAG 管道返回答案时，把源块映射回其边界框即可在原始 PDF 中高亮准确位置。

## 是否有自动化的 PDF 无障碍修复工具？

有。OpenDataLoader 是首个端到端自动化 PDF 无障碍的开源工具。自动标记遵循 Well-Tagged PDF 规范并使用 veraPDF 验证。布局分析引擎检测文档结构并自动生成无障碍标签。自动标记在 Apache 2.0 下将无标签 PDF 转换为标签 PDF（`format="tagged-pdf"`），无专有 SDK 依赖。企业附加组件提供 PDF/UA 导出和可视化标签编辑器。

## 如何将现有 PDF 转换为 PDF/UA？

OpenDataLoader 提供端到端管道：审计现有标签（`use_struct_tree=True`）、把无标签 PDF 自动标记为标签 PDF（`format="tagged-pdf"`，Apache 2.0 免费）、导出为 PDF/UA-1 或 PDF/UA-2（企业附加组件）。

## 如何使 PDF 符合 EAA 合规性？

欧洲无障碍法案要求在 2025 年 6 月 28 日之前提供无障碍数字产品。完整修复流程：审计 → 自动标记 → 标签 PDF → PDF/UA 导出。自动标记为标签 PDF 在 Apache 2.0 下开源；PDF/UA 导出和无障碍工作室是企业附加组件。

## OpenDataLoader PDF 是免费的吗？

核心库在 **Apache 2.0 下开源**，可免费用于商业用途。这包括所有提取功能（文本、表格、图像、OCR、公式和图表）、AI 安全过滤器、标签 PDF 支持以及自动标记为标签 PDF。企业附加组件（PDF/UA 导出、无障碍工作室）另行提供。

## 为什么许可证从 MPL 2.0 改为 Apache 2.0？

MPL 2.0 要求文件级 copyleft，通常会在企业采用前触发法律审查。Apache 2.0 完全宽松，没有 copyleft 义务，更容易集成到商业项目。2.0 之前的版本仍保持 MPL 2.0 授权，升级到 2.0+ 后遵循 Apache 2.0 条款，无需额外操作。
