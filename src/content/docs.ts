import accessibilityCompliance from "./docs/accessibility-compliance.md?raw";
import aiSafety from "./docs/ai-safety.md?raw";
import benchmark from "./docs/benchmark.md?raw";
import cliOptions from "./docs/cli-options.md?raw";
import faq from "./docs/faq.md?raw";
import hybridMode from "./docs/hybrid-mode.md?raw";
import intro from "./docs/intro.md?raw";
import jsonSchema from "./docs/json-schema.md?raw";
import quickStartJava from "./docs/quick-start-java.md?raw";
import quickStartNodejs from "./docs/quick-start-nodejs.md?raw";
import quickStartPython from "./docs/quick-start-python.md?raw";
import ragIntegration from "./docs/rag-integration.md?raw";
import readingOrder from "./docs/reading-order.md?raw";
import taggedPdf from "./docs/tagged-pdf.md?raw";

export type Doc = {
  slug: string;
  title: string;
  description: string;
  body: string;
};

export type DocGroup = {
  title: string;
  items: Doc[];
};

export const DOC_GROUPS: DocGroup[] = [
  {
    title: "开始",
    items: [
      {
        slug: "intro",
        title: "文档概览",
        description: "OpenDataLoader PDF 是什么，能解决什么问题",
        body: intro,
      },
      {
        slug: "quick-start-python",
        title: "Python 快速开始",
        description: "安装 opendataloader-pdf 并提取文本、表格与标题",
        body: quickStartPython,
      },
      {
        slug: "quick-start-nodejs",
        title: "Node.js 快速开始",
        description: "用 TypeScript 或 JavaScript 把 PDF 转换为 Markdown 或 JSON",
        body: quickStartNodejs,
      },
      {
        slug: "quick-start-java",
        title: "Java 快速开始",
        description: "作为 JVM 依赖或 CLI 集成 OpenDataLoader PDF",
        body: quickStartJava,
      },
    ],
  },
  {
    title: "核心能力",
    items: [
      {
        slug: "hybrid-mode",
        title: "混合模式",
        description: "把复杂页面路由到 AI 后端，兼顾速度与准确率",
        body: hybridMode,
      },
      {
        slug: "tagged-pdf",
        title: "标签 PDF",
        description: "使用原生结构标签，并生成屏幕阅读器可读的标签 PDF",
        body: taggedPdf,
      },
      {
        slug: "reading-order",
        title: "阅读顺序",
        description: "XY-Cut++ 如何处理多栏布局并保留阅读顺序",
        body: readingOrder,
      },
      {
        slug: "ai-safety",
        title: "AI 安全",
        description: "防御隐藏在 PDF 中的提示注入与敏感数据",
        body: aiSafety,
      },
    ],
  },
  {
    title: "应用指南",
    items: [
      {
        slug: "rag-integration",
        title: "RAG 集成",
        description: "在检索增强生成管道中使用 OpenDataLoader PDF",
        body: ragIntegration,
      },
      {
        slug: "accessibility-compliance",
        title: "无障碍合规",
        description: "EAA、ADA、Section 508 与 PDF/UA 要求",
        body: accessibilityCompliance,
      },
      {
        slug: "benchmark",
        title: "基准测试",
        description: "阅读顺序、表格、标题与速度的对比结果",
        body: benchmark,
      },
    ],
  },
  {
    title: "参考",
    items: [
      {
        slug: "cli-options",
        title: "CLI 选项",
        description: "命令行参数、默认值与示例",
        body: cliOptions,
      },
      {
        slug: "json-schema",
        title: "JSON 架构",
        description: "输出结构、元素类型与字段说明",
        body: jsonSchema,
      },
      {
        slug: "faq",
        title: "常见问题",
        description: "关于 RAG、LLM 与文档处理的常见疑问",
        body: faq,
      },
    ],
  },
];

export const DOCS: Doc[] = DOC_GROUPS.flatMap((group) => group.items);

export function getDoc(slug: string): Doc | undefined {
  return DOCS.find((doc) => doc.slug === slug);
}
