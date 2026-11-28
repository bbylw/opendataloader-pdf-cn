# OpenDataLoader PDF 文档

OpenDataLoader PDF 是一个面向 AI 数据管道的 PDF 解析器：把 PDF 转换为 **适合 LLM 使用的 Markdown 与 JSON**，保留阅读顺序、表格结构和每个元素的边界框，并且完全在本地运行。

## 为什么选择 OpenDataLoader

- **确定性** — 相同输入始终产生相同输出，不依赖 LLM 生成，不会幻觉
- **快速** — CPU 上每秒处理 60+ 页，批量并行时可超过 100 页/秒
- **隐私** — 100% 本地运行，文档不离开你的环境
- **准确** — 每个元素都带边界框，多栏布局阅读顺序正确

## 30 秒快速开始

```bash
pip install -U opendataloader-pdf
```

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="markdown,json"
)
```

## 它解决什么问题

| 问题 | 解决方案 |
|------|----------|
| 多栏文本读取顺序错误 | XY-Cut++ 算法保留正确阅读顺序 |
| 表格丢失结构 | 边框 + 聚类检测，保留行列结构 |
| 页眉页脚污染上下文 | 输出前自动过滤 |
| 引用缺少坐标 | 每个元素都有边界框 |
| 云端 API 带来隐私问题 | 100% 本地运行，数据不出机器 |
| 需要 GPU | 纯 CPU、基于规则，随处可运行 |

## 核心功能

### 面向 RAG 与 LLM 管道

- **结构化输出** — JSON 带语义类型（heading、paragraph、table、list、caption）
- **边界框** — 每个元素包含坐标，可用于精确引用
- **阅读顺序** — XY-Cut++ 正确处理多栏布局
- **噪声过滤** — 页眉、页脚、隐藏文本、水印自动移除
- **LangChain 集成** — 官方文档加载器

### 性能与隐私

- **无需 GPU** — 基于规则的快速启发式方法
- **本地优先** — 文档永远不会离开你的机器
- **高吞吐** — 高效处理数千份 PDF
- **多语言 SDK** — Python、Node.js、Java

### 文档理解

- **表格** — 检测边框、处理合并单元格
- **列表** — 编号、项目符号、嵌套
- **标题** — 自动检测层级
- **图像** — 提取并关联图注
- **标签 PDF** — PDF 自带结构标签时直接使用
- **AI 安全** — 自动过滤提示注入内容

## 基准测试

混合模式整体准确率 **0.907**，排名第一；表格准确率 **0.928**。详见[基准测试](#/docs/benchmark)。

## 继续阅读

- [Python 快速开始](#/docs/quick-start-python)
- [Node.js 快速开始](#/docs/quick-start-nodejs)
- [Java 快速开始](#/docs/quick-start-java)
- [混合模式](#/docs/hybrid-mode)
- [JSON 架构](#/docs/json-schema)
