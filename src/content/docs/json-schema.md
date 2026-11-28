# JSON 架构

了解 OpenDataLoader PDF 输出的布局结构。

每次包含 `json` 格式的转换都会生成一份层级文档，描述检测到的元素（页面、表格、列表、图注等）。可据此把字段映射到下游处理器。

## 根节点

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `file name` | string | 是 | 处理的 PDF 文件名 |
| `number of pages` | integer | 是 | 总页数 |
| `author` | string \| null | 是 | 作者 |
| `title` | string \| null | 是 | 标题 |
| `creation date` | string \| null | 是 | 创建日期 |
| `modification date` | string \| null | 是 | 修改日期 |
| `kids` | array | 是 | 顶层内容元素（按页） |

## 通用内容字段

所有内容元素共享以下基础属性：

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `type` | string | 是 | 元素类型：heading、paragraph、table、list、image、caption、formula、form field |
| `id` | integer | 否 | 唯一内容标识 |
| `level` | string | 否 | 标题或结构层级 |
| `page number` | integer | 是 | 元素所在页（从 1 开始） |
| `bounding box` | boundingBox | 是 | `[left, bottom, right, top]`，单位为 PDF 点 |

## 文本属性

文本节点（`paragraph`、`heading`、`caption`、`list item`）额外包含：

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `font` | string | 是 | 字体名 |
| `font size` | number | 是 | 字号 |
| `text color` | string | 是 | RGB 颜色字符串数组 |
| `content` | string | 是 | 原始文本 |
| `hidden text` | boolean | 否 | 是否为隐藏文本（如 OCR 层） |

## 标题

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `heading level` | integer | 是 | 标题层级（例如 1 表示 h1） |

## 图注

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `linked content id` | integer | 否 | 关联内容元素的 ID（表格、图像等） |

## 表格

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `number of rows` | integer | 是 | 行数 |
| `number of columns` | integer | 是 | 列数 |
| `previous table id` | integer | 否 | 跨页表格的前一个表格 ID |
| `next table id` | integer | 否 | 跨页表格的后一个表格 ID |
| `rows` | array | 是 | 行对象 |

### 表格行

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `type` | `"table row"` | 是 | 元素类型 |
| `row number` | integer | 是 | 行索引（从 1 开始） |
| `cells` | array | 是 | 单元格对象 |

### 表格单元格

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `row number` | integer | 是 | 单元格行索引 |
| `column number` | integer | 是 | 单元格列索引 |
| `row span` | integer | 是 | 跨行数 |
| `column span` | integer | 是 | 跨列数 |
| `kids` | array | 是 | 嵌套内容元素 |

## 列表

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `numbering style` | string | 是 | 标记样式（有序、项目符号等） |
| `number of list items` | integer | 是 | 项目数 |
| `previous list id` | integer | 否 | 前一个列表 ID |
| `next list id` | integer | 否 | 后一个列表 ID |
| `list items` | array | 是 | 列表项节点 |

## 图像

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `source` | string | 否 | 图像文件的相对路径 |
| `data` | string | 否 | Base64 数据 URI（`image-output` 为 `embedded` 时） |
| `format` | string | 否 | 图像格式（`png`、`jpeg`） |

## 页眉与页脚

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `type` | string | 是 | `header` 或 `footer` |
| `kids` | array | 是 | 页眉/页脚内的内容元素 |

## 文本块

| 字段 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `kids` | array | 是 | 文本块的子元素 |

## 示例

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

完整 JSON Schema 见仓库根目录的 [`schema.json`](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/schema.json)。
