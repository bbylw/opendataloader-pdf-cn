# 基准测试

OpenDataLoader PDF 的基准测试结果。

## 关于基准项目

PDF 无处不在，但 LLM 无法直接读取。把 PDF 转换为 Markdown 可以保留标题、表格和阅读顺序等结构，帮助 LLM 理解并准确回答。

该基准比较开源 PDF 转 Markdown 引擎，帮助你为 RAG 管道或文档处理流程选择合适的工具。

**我们衡量的内容：**

- **阅读顺序** — 文本是否按正确顺序提取？
- **表格保真度** — 表格是否被准确重建？
- **标题层级** — 文档结构是否被保留？

评估管线是模块化的，可以低成本地添加新引擎、语料或指标。

## 基准结果

### 快速对比

| 引擎 | 整体 | 阅读顺序 | 表格 | 标题 | 速度 (s/页) | 许可证 |
|------|------|----------|------|------|-------------|--------|
| **opendataloader [hybrid]** | **0.907** | **0.934** | **0.928** | 0.821 | 0.463 | Apache-2.0 |
| nutrient | 0.885 | 0.925 | 0.708 | 0.819 | **0.008** | 商业 |
| docling | 0.882 | 0.898 | 0.887 | **0.824** | 0.762 | MIT |
| marker | 0.861 | 0.890 | 0.808 | 0.796 | 53.932 | GPL-3.0 |
| unstructured [hi_res] | 0.841 | 0.904 | 0.588 | 0.749 | 3.008 | Apache-2.0 |
| edgeparse | 0.837 | 0.894 | 0.717 | 0.706 | 0.036 | Apache-2.0 |
| **opendataloader** | 0.831 | 0.902 | 0.489 | 0.739 | 0.015 | Apache-2.0 |
| mineru | 0.831 | 0.857 | 0.873 | 0.743 | 5.962 | AGPL-3.0 |
| pymupdf4llm | 0.732 | 0.885 | 0.401 | 0.412 | 0.091 | AGPL-3.0 |
| unstructured | 0.686 | 0.882 | 0.000 | 0.388 | 0.077 | Apache-2.0 |
| markitdown | 0.589 | 0.844 | 0.273 | 0.000 | 0.114 | MIT |
| liteparse | 0.576 | 0.866 | 0.000 | 0.000 | 1.061 | Apache-2.0 |

> 分数归一化到 [0, 1]。准确率越高越好，速度越低越好。**粗体**表示最佳表现。

## 详细指标

- [阅读顺序（NID）](https://opendataloader.org/docs/benchmark/nid) — 文本是否按正确顺序提取
- [表格结构（TEDS）](https://opendataloader.org/docs/benchmark/teds) — 表格是否被准确重建
- [标题层级（MHS）](https://opendataloader.org/docs/benchmark/mhs) — 标题层级是否被保留
- [提取速度（秒/页）](https://opendataloader.org/docs/benchmark/speed) — 每页处理耗时

完整基准详情与可复现管线见 [opendataloader-bench](https://github.com/opendataloader-project/opendataloader-bench)。

## 如何解读

- **本地模式已经更快**：0.015 s/页，约为 docling 的 50 倍、marker 的数千倍。
- **混合模式以速度换准确率**：0.463 s/页，但在表格（0.489 → 0.928）和阅读顺序上显著提升。
- **许可证同样重要**：Apache-2.0 便于商业集成；部分高准确率竞品使用 AGPL-3.0 或商业许可。
