# 标签 PDF

使用 PDF 原生结构标签，实现准确的 AI 数据提取与无障碍合规。

## 为什么标签 PDF 对 AI 很重要

标签 PDF 包含语义结构（标题、段落、列表、表格），直接告诉 AI 文档是如何组织的。当 PDF 拥有正确的标签时，你可以得到：

- **准确的布局意图** — 无需猜测，无需启发式
- **正确的阅读顺序** — 保留作者预期的流程
- **语义层级** — 标题、列表、表格被正确识别

### 无障碍法规

多项法规要求可访问的数字文档，推动了标签 PDF 的广泛采用，包括欧洲无障碍法案（EAA）、美国 ADA/Section 508 以及其他司法辖区的类似法律。详见[无障碍合规](#/docs/accessibility-compliance)。

**OpenDataLoader 利用这一转变** — 当存在结构标签时，我们提取作者预期的确切布局，而不是猜测。

## 如何使用标签 PDF

通过 `use_struct_tree` 选项启用：

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    use_struct_tree=True           # 使用 PDF 原生结构标签
)
```

大多数 PDF 解析器完全忽略结构标签，OpenDataLoader 是少数完整支持它们的工具之一。

### CLI 用法

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf file1.pdf file2.pdf folder/ \
  --output-dir output/ \
  --use-struct-tree
```

### 检查 PDF 是否带标签

如果 PDF 缺少结构标签，OpenDataLoader 会记录警告并回退到视觉启发式（XY-Cut++ 算法）：

```text
WARN: Document lacks structure tree, falling back to visual heuristics
```

> **输出质量取决于标签质量。** 并非所有标签 PDF 都是良好标记的。对于标签稀疏或不正确的 PDF，默认启发式模式或 `--hybrid docling-fast` 往往效果更好。

> **`--use-struct-tree` 优先于 `--hybrid`。** 在标签 PDF 上同时设置两者时，将使用结构树，不会调用混合后端。

## 开发状态

| 功能 | 用途 | 状态 |
|------|------|------|
| 标签提取 | 使用已有标签确定文档结构 | 可用 |
| 自动标记引擎 | 为无标签 PDF 生成结构标签 | 可用 |
| 标签验证 | 按 PDF Association 建议验证标签 | 进行中 |
| PDF/UA 验证 | 验证是否符合 PDF/UA 标准 | 2026 Q3 |
| 混合提取 | 结合标签与视觉启发式 | 进行中 |

## 生成标签 PDF（自动标记）

从无标签 PDF 生成带结构标签的屏幕阅读器可读 PDF：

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
opendataloader-pdf --format tagged-pdf file1.pdf file2.pdf folder/
```

可与其他格式组合：`format="json,tagged-pdf"`。

自动标记遵循 [Well-Tagged PDF 规范](https://pdfa.org/resource/well-tagged-pdf/)，并使用 veraPDF 验证。

## 使用场景

### 研究论文

良好标记的论文让 AI 准确识别作者、所属机构和章节，从而自动建立引用。

### 财务报告

正确的标签让我们精确提取资产负债表标题和数据单元格，自动化分析而无需容易出错的启发式。

### 法律合同

标签帮助 AI 快速识别并交叉引用条款、日期和当事方，加速法律审查。

## 延伸阅读

- [标签 PDF 与 RAG](https://opendataloader.org/docs/tagged-pdf-rag)
- [无障碍合规](#/docs/accessibility-compliance)
- [行业协作](https://opendataloader.org/docs/tagged-pdf-collaboration)
