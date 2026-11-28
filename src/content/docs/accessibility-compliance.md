# PDF 无障碍合规指南

在 OpenDataLoader PDF 的帮助下应对 EAA、ADA、Section 508 与 PDF/UA 要求。

## 为什么 PDF 无障碍很重要

数字无障碍正日益成为法律要求。全球多项法规要求提供无障碍的数字文档，包括 PDF。组织应查阅官方来源并咨询法律顾问以确认合规要求。

## 主要法规

- **欧洲无障碍法案（EAA）** — 要求数字产品与服务可访问的欧盟指令。
- **ADA 与 Section 508** — 美国联邦机构与公共住宿设施的数字无障碍法律。
- **数字包容法** — 韩国对数字服务的无障碍要求。
- **无障碍加拿大法案（ACA）** — 加拿大联邦无障碍立法。

具体生效日期、要求与罚则请查阅官方监管来源。

## PDF/UA：技术标准

[PDF/UA](https://pdfa.org/supporting-pdf-ua/)（PDF/Universal Accessibility，ISO 14289）是可访问 PDF 文档的国际标准。

### PDF/UA 的要求

1. **结构标签** — 文档必须拥有完整的标签树
2. **阅读顺序** — 结构树中定义逻辑顺序
3. **替代文本** — 图像和图形必须有替代文本
4. **语言声明** — 必须设置文档语言
5. **Unicode 映射** — 所有文本必须映射到 Unicode 字符

### PDF/UA 版本

- **PDF/UA-1** — 基于 PDF 1.7
- **PDF/UA-2** — 基于 PDF 2.0，新增 MathML 支持

## OpenDataLoader PDF 如何提供帮助

### 1. 提取结构标签

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    use_struct_tree=True           # 使用 PDF 原生结构标签
)
```

这会保留作者预期的阅读顺序和语义结构。

### 2. 检测标签与无标签 PDF

如果 PDF 缺少结构标签，OpenDataLoader 会回退到视觉启发式（XY-Cut++ 算法）：

```bash
opendataloader-pdf file1.pdf folder/ --output-dir output/ --use-struct-tree
```

### 3. 自动标记引擎

从无标签文档自动生成可访问的标签 PDF：

```python
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="tagged-pdf"            # 生成标签 PDF
)
```

```bash
opendataloader-pdf --format tagged-pdf file1.pdf file2.pdf folder/
```

### 4. 导出 PDF/UA（企业版）

把标签 PDF 转换为符合 PDF/UA-1 或 PDF/UA-2 的输出，作为企业附加组件提供。

### 5. 无障碍工作台（企业版）

在导出前审查、调整并批准标签的可视化编辑器，作为企业附加组件提供。

## 合规工作流

```text
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  1. 审计         │───▶│  2. 自动标记     │───▶│  3. 导出         │───▶│  4. 工作台       │
│  (检查标签)      │    │  (→ 标签 PDF)   │    │  (PDF/UA)        │    │  (可视化编辑)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └─────────────────┘
        │                      │                      │                      │
        ▼                      ▼                      ▼                      ▼
  use_struct_tree     format="tagged-pdf"       PDF/UA 导出          无障碍工作台
  (现已可用)          (已可用, Apache 2.0)       (企业版)              (企业版)
```

## 最佳实践

1. **审计现有 PDF** — 确定哪些文档需要修复
2. **优先高流量文档** — 从访问最多的内容开始
3. **创建可访问模板** — 确保新文档天生可访问
4. **自动化验证** — 把 PDF/UA 检查集成到发布流程
5. **咨询法律顾问** — 确认所在司法辖区的具体合规要求

## 延伸阅读

- [标签 PDF](#/docs/tagged-pdf)
- [标签 PDF 与 RAG](https://opendataloader.org/docs/tagged-pdf-rag)
- [行业协作](https://opendataloader.org/docs/tagged-pdf-collaboration)
- [路线图](https://opendataloader.org/docs/upcoming-roadmap)
