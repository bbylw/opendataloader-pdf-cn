# RAG 集成指南

如何在检索增强生成（RAG）管道中使用 OpenDataLoader PDF。

## 为什么 PDF 解析对 RAG 很重要

OpenDataLoader 专为 RAG 管道设计，提供带每个元素边界框的结构化输出。

## 基本 RAG 工作流

```text
┌─────────────┐    ┌──────────────────┐    ┌─────────────┐
│   PDF 文件   │ →  │ OpenDataLoader   │ →  │ Markdown /  │
└─────────────┘    └──────────────────┘    │   JSON      │
                                           └─────────────┘
                                                  ↓
┌─────────────┐    ┌──────────────────┐    ┌─────────────┐
│  LLM 回答    │ ←  │    向量存储       │ ←  │  分块与嵌入  │
└─────────────┘    └──────────────────┘    └─────────────┘
```

## 可运行示例

```bash
git clone https://github.com/opendataloader-project/opendataloader-pdf
cd opendataloader-pdf/examples/python/rag

# 基础分块（无外部依赖）
pip install opendataloader-pdf
python basic_chunking.py

# LangChain 集成
pip install -r requirements.txt
python langchain_example.py
```

## 快速开始

### 步骤 1：转换 PDF

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="json,markdown",
    quiet=True,
)
```

### 步骤 2：加载与分块

```python
import json

with open("output/document.json", encoding="utf-8") as f:
    doc = json.load(f)

chunks = []
for element in doc["kids"]:
    if element["type"] in ("paragraph", "heading", "list"):
        chunks.append({
            "text": element.get("content", ""),
            "metadata": {
                "type": element["type"],
                "page": element.get("page number"),
                "bbox": element.get("bounding box"),
                "source": doc.get("file name"),
            },
        })
```

### 步骤 3：嵌入与存储

```python
for chunk in chunks:
    text = chunk["text"]          # 要嵌入的文本
    metadata = chunk["metadata"]  # 页码、边界框、来源，用于引用

    # 你的嵌入步骤：
    # embedding = your_model.embed(text)
    # vector_store.add(embedding, metadata=metadata)
```

## 使用边界框做引用

```python
import json

with open("output/document.json", encoding="utf-8") as f:
    doc = json.load(f)

for element in doc["kids"]:
    content = element.get("content", "")
    bbox = element.get("bounding box")   # [left, bottom, right, top]
    page = element.get("page number")
    element_type = element.get("type")

    chunk_metadata = {
        "page": page,
        "bbox": bbox,
        "type": element_type,
    }
```

### 引用格式示例

```python
def format_citation(metadata):
    source = metadata.get("source", "unknown")
    page = metadata.get("page")
    bbox = metadata.get("bbox")

    citation = f"Source: {source}"
    if page:
        citation += f", Page {page}"
    if bbox:
        citation += f", Position ({bbox[0]:.0f}, {bbox[1]:.0f})"
    return citation

# 输出: "Source: document.pdf, Page 3, Position (72, 450)"
```

## 分块策略

### 按语义元素

每个段落、标题或列表元素生成一个块，适合细粒度检索和精确引用。

```python
def chunk_by_element(doc):
    chunks = []
    for element in doc["kids"]:
        if element["type"] in ("paragraph", "heading", "list"):
            chunks.append({
                "text": element.get("content", ""),
                "metadata": {
                    "type": element["type"],
                    "page": element.get("page number"),
                    "bbox": element.get("bounding box"),
                    "source": doc.get("file name"),
                },
            })
    return chunks
```

### 按标题（章节）

把标题下的内容合并为完整章节，适合上下文丰富的检索与主题搜索。

```python
def chunk_by_section(doc):
    chunks = []
    current_heading = None
    current_content = []
    current_start_page = None

    for element in doc["kids"]:
        if element["type"] == "heading":
            if current_content:
                chunks.append({
                    "text": "\n".join(current_content),
                    "metadata": {
                        "heading": current_heading,
                        "page": current_start_page,
                        "source": doc.get("file name"),
                    },
                })
            current_heading = element.get("content", "")
            current_content = [current_heading]
            current_start_page = element.get("page number")
        elif element["type"] in ("paragraph", "list"):
            content = element.get("content", "")
            if content:
                current_content.append(content)

    if current_content:
        chunks.append({
            "text": "\n".join(current_content),
            "metadata": {"heading": current_heading, "page": current_start_page},
        })
    return chunks
```

### 合并小块（最小长度）

合并小段落，避免块过于碎片化：

```python
def chunk_with_min_size(doc, min_chars=200):
    chunks = []
    buffer_text = ""
    buffer_pages = []

    for element in doc["kids"]:
        if element["type"] in ("paragraph", "heading", "list"):
            buffer_text += element.get("content", "") + "\n"
            page = element.get("page number")
            if page and page not in buffer_pages:
                buffer_pages.append(page)

            if len(buffer_text) >= min_chars:
                chunks.append({
                    "text": buffer_text.strip(),
                    "metadata": {"pages": buffer_pages.copy()},
                })
                buffer_text = ""
                buffer_pages = []

    if buffer_text.strip():
        chunks.append({
            "text": buffer_text.strip(),
            "metadata": {"pages": buffer_pages},
        })
    return chunks
```

### 表格单独成块

表格信息密度高，建议单独分块并保留完整结构：

```python
for element in doc["kids"]:
    if element["type"] == "table":
        chunks.append({
            "type": "table",
            "content": element,
            "page": element.get("page number"),
        })
```

## 过滤噪声

OpenDataLoader 会自动过滤污染 RAG 上下文的内容：

- **页眉/页脚**：重复的页面元素被移除
- **隐藏文本**：透明或页面外内容被过滤
- **水印**：背景元素被排除

## 性能建议

### 批量处理

```python
opendataloader_pdf.convert(
    input_path="documents/",
    output_dir="output/",
    format="json,markdown",
    quiet=True,
)
```

> **为什么要批量**：每次 CLI 调用都会启动新的 Java 进程（约 1–2 秒开销）。在一条命令中传入所有文件可在单个 JVM 中处理，对大量文档显著更快。

### 输出格式选择

| 格式 | 用途 | 体积 |
|------|------|------|
| `markdown` | 用于分块/嵌入的文本 | 最小 |
| `json` | 带元数据的结构化数据 | 中等 |
| `json,markdown` | 两者（RAG 推荐） | 较大 |

## 常见问题

### 不同栏的文本混在一起

阅读顺序默认启用（XY-Cut++）。若仍有问题，PDF 布局可能不规则，标签 PDF 可尝试 `--use-struct-tree`。

### 页眉页脚出现在块中

默认会被过滤。若仍出现，检查它们是否属于正文内容流。

### 表格丢失结构

表格请使用 JSON 输出，它保留行列结构。

### 块太多太小

使用带最小长度阈值的合并策略：`chunk_with_min_size(doc, min_chars=500)`。

## LangChain 集成

```bash
pip install -U langchain-opendataloader-pdf
```

```python
from langchain_opendataloader_pdf import OpenDataLoaderPDFLoader

loader = OpenDataLoaderPDFLoader(
    file_path=["document.pdf", "folder/"],
    format="text",
    quiet=True,
)
documents = loader.load()
```

## 最佳实践

1. **多栏文档始终启用阅读顺序**
2. **需要引用坐标时使用 JSON 输出**
3. **简单文本分块使用 Markdown 输出**
4. **保持 AI 安全过滤器开启**，避免提示注入
5. **按语义元素分块**（标题、段落）而非固定长度
6. **随块存储边界框**，以获得精确引用
