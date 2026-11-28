# Python 快速开始

安装 `opendataloader-pdf`，用 Python 从 PDF 中提取文本、表格和标题。需要 Java 11+ 与 Python 3.10+。

Python 是最快的上手方式。该包包含绑定、CLI 入口以及本地运行的 AI 安全过滤器。

## 环境要求

- Python 3.10 或更高版本
- 系统 `PATH` 中可用的 Java 11+

安装前先确认 Java：

```bash
java -version
```

如果找不到 `java`，请安装 JDK（例如从 [Adoptium](https://adoptium.net/) 下载）。

## 安装

```bash
pip install -U opendataloader-pdf
```

建议定期升级，以获取模型、解析器和安全性的改进。

## 在 Python 中转换 PDF

```python
import opendataloader_pdf

# 一次调用批量处理所有文件 — 每次 convert() 都会启动 JVM 进程，因此重复调用很慢
opendataloader_pdf.convert(
    input_path=["file1.pdf", "file2.pdf", "folder/"],
    output_dir="output/",
    format="json,html,pdf,markdown",
)
```

### `convert()` 常用选项

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `input_path` | `str \| list[str]` | 必填 | PDF 文件或目录 |
| `output_dir` | `str` | 输入文件所在目录 | 输出目录 |
| `password` | `str` | — | 加密 PDF 的密码 |
| `format` | `str \| list[str]` | `json` | `json`、`text`、`html`、`pdf`、`markdown`、`tagged-pdf` |
| `quiet` | `bool` | `False` | 关闭控制台日志 |
| `sanitize` | `bool` | `False` | 将邮箱、电话、IP、信用卡、URL 替换为占位符 |
| `sanitize_rules` | `str` | — | 自定义清理规则 JSON 文件路径，同时开启 `--sanitize` |
| `keep_line_breaks` | `bool` | `False` | 保留原始换行 |
| `use_struct_tree` | `bool` | `False` | 使用 PDF 结构树（标签 PDF）。优先于 `--hybrid` |
| `table_method` | `str` | `"default"` | `default`（基于边框）或 `cluster`（边框 + 聚类） |
| `reading_order` | `str` | `"xycut"` | `off` 或 `xycut` |
| `markdown_page_separator` | `str` | — | Markdown 分页符，可用 `%page-number%` |
| `markdown_with_html` | `bool` | `False` | 在 Markdown 中允许 HTML（如多行合并表格） |
| `image_output` | `str` | `"external"` | `off`、`embedded`（Base64）或 `external` |
| `image_format` | `str` | `"png"` | `png` 或 `jpeg` |
| `pages` | `str` | 全部 | 指定页面，如 `"1,3,5-7"` |
| `include_header_footer` | `bool` | `False` | 保留页眉页脚 |
| `detect_strikethrough` | `bool` | `False` | 检测删除线（实验性） |
| `hybrid` | `str` | `"off"` | 混合后端：`off`、`docling-fast` |
| `hybrid_mode` | `str` | `"auto"` | `auto`（逐页判断）或 `full`（全部页面走后端） |
| `hybrid_url` | `str` | — | 混合后端地址 |
| `hybrid_timeout` | `str` | `"0"` | 后端请求超时（毫秒） |
| `hybrid_chunk_size` | `str` | `"50"` | 单次请求发送的最大页数 |
| `hybrid_fallback` | `bool` | `False` | 后端出错时回退到 Java |
| `to_stdout` | `bool` | `False` | 输出到标准输出（仅 `text` 或 `markdown`） |
| `threads` | `str` | `"1"` | 每页处理的线程数（实验性） |
| `image_resolution` | `str` | `144.0` | 图像渲染 DPI |
| `space_ratio` | `str` | `0.17` | 自动插入空格的阈值系数 |
| `include_links` | `bool` | `False` | 在 Markdown / HTML 中输出 PDF 的 URI 链接 |

完整参数列表见[上游 Python 选项参考](https://opendataloader.org/docs/reference/python-convert-options)。

### CLI 用法

同一次安装也提供命令行工具：

```bash
# 一次调用批量处理所有文件 — 每次调用都会启动 JVM 进程，因此重复调用很慢
opendataloader-pdf file1.pdf file2.pdf folder/ \
  -o output/ \
  -f json,html,pdf,markdown
```

## LangChain 集成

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

## 下一步

- 构建 RAG 管道：[RAG 集成指南](#/docs/rag-integration)
- 了解输出结构：[JSON 架构](#/docs/json-schema)
- 多栏文档：[阅读顺序](#/docs/reading-order)
