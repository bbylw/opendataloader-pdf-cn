import { useEffect, useState } from "react";

export default function Landing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (elements.length === 0) return;

    const markVisibleIfInView = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 40) {
        element.classList.add("visible");
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 40px 0px" },
    );

    elements.forEach((element) => {
      if (!markVisibleIfInView(element)) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <>
      {/* ============ NAV ============ */}
      <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-ink/70 border-b border-border/40">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 h-16">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-heading font-bold text-white tracking-tight">OpenDataLoader</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted">
            <a href="#features" className="hover:text-white transition-colors">
              功能
            </a>
            <a href="#benchmark" className="hover:text-white transition-colors">
              基准测试
            </a>
            <a href="#quickstart" className="hover:text-white transition-colors">
              快速开始
            </a>
            <a href="#hybrid" className="hover:text-white transition-colors">
              混合模式
            </a>
            <a href="#accessibility" className="hover:text-white transition-colors">
              无障碍
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a href="#/docs" className="hover:text-white transition-colors">
              文档
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#/docs"
              className="md:hidden text-sm text-muted hover:text-white transition-colors px-2 py-1"
            >
              文档
            </a>
            <a
              href="#quickstart"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white font-heading font-semibold text-sm hover:bg-accent-light transition-colors active:scale-[0.98]"
            >
              开始使用
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* ============ HERO ============ */}
      <section className="hero-mesh min-h-[100dvh] flex items-center pt-20 pb-16 relative overflow-hidden">
        {/* Decorative grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        ></div>

        <div className="max-w-[1400px] mx-auto px-6 w-full relative">
          <div className="grid lg:grid-cols-[1fr_0.85fr] gap-16 items-center">
            {/* Left */}
            <div className="min-w-0">
              <div className="flex items-center gap-3 mb-8">
                <span className="tag bg-accent/15 text-accent">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  基准测试排名 #1 — 整体 0.907
                </span>
                <span className="tag bg-success/15 text-success">Apache 2.0</span>
              </div>

              <h1 className="font-heading font-bold text-[clamp(2.5rem,5vw,4rem)] leading-[1.08] tracking-tighter text-white mb-6">
                面向 AI 数据的
                <br />
                <span className="text-accent">PDF 解析器</span>
              </h1>

              <p className="text-lg text-muted leading-relaxed max-w-[55ch] mb-4">
                从任何 PDF 提取 Markdown、JSON（带边界框）和 HTML。确定性本地模式 + AI
                混合模式处理复杂页面。首个开源端到端 PDF 自动标记工具。
              </p>
              <p className="text-sm text-muted/70 mb-8">
                Python · Node.js · Java SDK &nbsp;|&nbsp; Java 11+ &nbsp;|&nbsp; 无需 GPU
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#quickstart"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-accent text-white font-heading font-semibold hover:bg-accent-light transition-colors active:scale-[0.98]"
                >
                  30 秒快速开始
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a
                  href="#benchmark"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-muted font-heading font-medium hover:border-accent/50 hover:text-white transition-colors"
                >
                  查看基准测试
                </a>
              </div>
            </div>

            {/* Right — code preview */}
            <div className="min-w-0">
              <div className="code-block">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/60">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
                  </div>
                  <span className="ml-2 text-xs text-muted font-mono">quickstart.py</span>
                </div>
                <pre className="font-mono text-[0.82rem] leading-7">
                  <code>
                    <span className="text-sky">pip install</span>{" "}
                    <span className="text-accent-light">-U opendataloader-pdf</span>
                    {"\n\n"}
                    <span className="text-muted">import</span>{" "}
                    <span className="text-white">opendataloader_pdf</span>
                    {"\n\n"}
                    <span className="text-muted"># 一次调用批量处理</span>
                    {"\n"}
                    <span className="text-white">opendataloader_pdf</span>.
                    <span className="text-sky">convert</span>({"\n"}
                    {"    "}
                    <span className="text-accent-light">input_path</span>=
                    <span className="text-success">
                      [&quot;file1.pdf&quot;, &quot;folder/&quot;]
                    </span>
                    ,{"\n"}
                    {"    "}
                    <span className="text-accent-light">output_dir</span>=
                    <span className="text-success">&quot;output/&quot;</span>,{"\n"}
                    {"    "}
                    <span className="text-accent-light">format</span>=
                    <span className="text-success">&quot;markdown,json&quot;</span>
                    {"\n"})
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROBLEM / SOLUTION ============ */}
      <section className="py-24 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              解决什么问题？
            </h2>
            <p className="text-muted max-w-[60ch] mx-auto">
              从 PDF 数据提取到无障碍合规，端到端覆盖
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="reveal bento-card bg-card rounded-2xl p-7 border border-border/50">
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center mb-5">
                <svg
                  className="w-5 h-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 6h16M4 12h16M4 18h7" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">结构丢失</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                PDF 解析时阅读顺序错误、表格损坏、无元素坐标
              </p>
              <div className="border-t border-border/50 pt-4">
                <p className="text-sm text-accent-light">
                  确定性本地 PDF 转 Markdown/JSON，XY-Cut++ 阅读顺序，每个元素带边界框
                </p>
              </div>
              <span className="tag bg-success/10 text-success mt-4">已发布</span>
            </div>

            {/* Card 2 */}
            <div
              className="reveal bento-card bg-card rounded-2xl p-7 border border-border/50"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-sky/15 flex items-center justify-center mb-5">
                <svg
                  className="w-5 h-5 text-sky"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">
                复杂文档需要 AI
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                复杂表格、扫描 PDF、公式、图表需要 AI 级理解
              </p>
              <div className="border-t border-border/50 pt-4">
                <p className="text-sm text-sky">
                  混合模式将复杂页面路由到 AI 后端，基准测试排名第一
                </p>
              </div>
              <span className="tag bg-success/10 text-success mt-4">已发布</span>
            </div>

            {/* Card 3 */}
            <div
              className="reveal bento-card bg-card rounded-2xl p-7 border border-border/50"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-warn/15 flex items-center justify-center mb-5">
                <svg
                  className="w-5 h-5 text-warn"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829" />
                  <circle cx="8" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">无障碍合规</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                EAA、ADA、Section 508 强制执行，手动修复每份 $50–200
              </p>
              <div className="border-t border-border/50 pt-4">
                <p className="text-sm text-warn">
                  自动标记：布局分析 → 标签 PDF，与 PDF Association 和 veraPDF 协作
                </p>
              </div>
              <span className="tag bg-success/10 text-success mt-4">已发布</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="py-24 bg-surface/50 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              功能矩阵
            </h2>
            <p className="text-muted max-w-[50ch] mx-auto">
              开源核心 + 企业附加组件，覆盖完整 PDF 处理管道
            </p>
          </div>

          <div className="reveal grid lg:grid-cols-2 gap-6">
            {/* Data Extraction */}
            <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
              <div className="px-6 py-4 border-b border-border/40 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7c0-2-1-3-3-3H7c-2 0-3 1-3 3z" />
                    <path d="M9 12h6m-3-3v6" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-white">数据提取</h3>
              </div>
              <div className="p-1">
                <table className="w-full data-table">
                  <tbody>
                    <tr>
                      <td className="text-white">正确阅读顺序的文本提取</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">每个元素的边界框</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">表格提取（简单 + 复杂/无边框）</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">标题层级 · 列表检测</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">图像提取（带坐标）</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">AI 图表/图像描述</td>
                      <td className="text-right">
                        <span className="tag bg-sky/10 text-sky text-xs">混合模式</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">扫描 PDF 的 OCR（80+ 语言）</td>
                      <td className="text-right">
                        <span className="tag bg-sky/10 text-sky text-xs">混合模式</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">公式提取（LaTeX）</td>
                      <td className="text-right">
                        <span className="tag bg-sky/10 text-sky text-xs">混合模式</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">AI 安全（提示注入过滤）</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Accessibility */}
            <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
              <div className="px-6 py-4 border-b border-border/40 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-warn/15 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-warn"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-white">无障碍</h3>
              </div>
              <div className="p-1">
                <table className="w-full data-table">
                  <tbody>
                    <tr>
                      <td className="text-white">标签 PDF 结构提取</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">自动标记 → 标签 PDF</td>
                      <td className="text-right">
                        <span className="tag bg-success/10 text-success text-xs">免费</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">PDF/UA-1 · PDF/UA-2 导出</td>
                      <td className="text-right">
                        <span className="tag bg-[#a78bfa]/10 text-[#a78bfa] text-xs">企业版</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="text-white">无障碍工作室（可视化编辑器）</td>
                      <td className="text-right">
                        <span className="tag bg-[#a78bfa]/10 text-[#a78bfa] text-xs">企业版</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-5 border-t border-border/40">
                <h4 className="font-heading font-semibold text-white text-sm mb-3">合规法规</h4>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">欧洲无障碍法案 (EAA)</span>
                    <span className="text-accent-light font-mono text-xs">2025.06.28</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">ADA & Section 508</span>
                    <span className="text-success font-mono text-xs">已生效</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">韩国数字包容法</span>
                    <span className="text-success font-mono text-xs">已生效</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Output formats */}
          <div className="reveal mt-6 bg-card rounded-2xl border border-border/50 p-7">
            <h3 className="font-heading font-semibold text-white text-lg mb-5">输出格式</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-ink/60 rounded-xl p-4 border border-border/30">
                <p className="font-heading font-semibold text-accent text-sm mb-1">JSON</p>
                <p className="text-xs text-muted">带边界框、语义类型的结构化数据</p>
              </div>
              <div className="bg-ink/60 rounded-xl p-4 border border-border/30">
                <p className="font-heading font-semibold text-sky text-sm mb-1">Markdown</p>
                <p className="text-xs text-muted">用于 LLM 上下文、RAG 分块的清晰文本</p>
              </div>
              <div className="bg-ink/60 rounded-xl p-4 border border-border/30">
                <p className="font-heading font-semibold text-success text-sm mb-1">HTML</p>
                <p className="text-xs text-muted">带样式的 Web 显示</p>
              </div>
              <div className="bg-ink/60 rounded-xl p-4 border border-border/30">
                <p className="font-heading font-semibold text-warn text-sm mb-1">标注 PDF</p>
                <p className="text-xs text-muted">可视化调试，查看检测到的结构</p>
              </div>
              <div className="bg-ink/60 rounded-xl p-4 border border-border/30">
                <p className="font-heading font-semibold text-[#a78bfa] text-sm mb-1">Text</p>
                <p className="text-xs text-muted">纯文本提取</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BENCHMARK ============ */}
      <section id="benchmark" className="py-24 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              提取基准测试
            </h2>
            <p className="text-muted max-w-[65ch] mx-auto">
              200 个真实 PDF 上的阅读顺序、表格和标题提取准确率。分数归一化到 [0,1]
            </p>
          </div>

          <div className="reveal overflow-x-auto">
            <table className="w-full data-table min-w-[700px]">
              <thead>
                <tr className="bg-card/60">
                  <th>引擎</th>
                  <th>整体</th>
                  <th>阅读顺序</th>
                  <th>表格</th>
                  <th>标题</th>
                  <th>速度 (s/页)</th>
                  <th>许可证</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-accent/[0.06]">
                  <td className="font-heading font-semibold text-accent">
                    opendataloader [hybrid]
                  </td>
                  <td className="font-mono font-semibold text-accent">0.907</td>
                  <td className="font-mono text-white">0.934</td>
                  <td className="font-mono text-white">0.928</td>
                  <td className="font-mono text-muted">0.821</td>
                  <td className="font-mono text-muted">0.463</td>
                  <td className="font-mono text-muted">Apache-2.0</td>
                </tr>
                <tr>
                  <td className="text-white">nutrient</td>
                  <td className="font-mono text-white">0.885</td>
                  <td className="font-mono text-muted">0.925</td>
                  <td className="font-mono text-muted">0.708</td>
                  <td className="font-mono text-muted">0.819</td>
                  <td className="font-mono font-semibold text-success">0.008</td>
                  <td className="font-mono text-muted">商业</td>
                </tr>
                <tr>
                  <td className="text-white">docling</td>
                  <td className="font-mono text-white">0.882</td>
                  <td className="font-mono text-muted">0.898</td>
                  <td className="font-mono text-muted">0.887</td>
                  <td className="font-mono font-semibold text-sky">0.824</td>
                  <td className="font-mono text-muted">0.762</td>
                  <td className="font-mono text-muted">MIT</td>
                </tr>
                <tr>
                  <td className="text-white">marker</td>
                  <td className="font-mono text-white">0.861</td>
                  <td className="font-mono text-muted">0.890</td>
                  <td className="font-mono text-muted">0.808</td>
                  <td className="font-mono text-muted">0.796</td>
                  <td className="font-mono text-muted">53.932</td>
                  <td className="font-mono text-muted">GPL-3.0</td>
                </tr>
                <tr>
                  <td className="text-white">unstructured [hi_res]</td>
                  <td className="font-mono text-white">0.841</td>
                  <td className="font-mono text-muted">0.904</td>
                  <td className="font-mono text-muted">0.588</td>
                  <td className="font-mono text-muted">0.749</td>
                  <td className="font-mono text-muted">3.008</td>
                  <td className="font-mono text-muted">Apache-2.0</td>
                </tr>
                <tr>
                  <td className="text-white">opendataloader（本地）</td>
                  <td className="font-mono text-white">0.831</td>
                  <td className="font-mono text-muted">0.902</td>
                  <td className="font-mono text-muted">0.489</td>
                  <td className="font-mono text-muted">0.739</td>
                  <td className="font-mono font-semibold text-success">0.015</td>
                  <td className="font-mono text-muted">Apache-2.0</td>
                </tr>
                <tr>
                  <td className="text-white">mineru</td>
                  <td className="font-mono text-white">0.831</td>
                  <td className="font-mono text-muted">0.857</td>
                  <td className="font-mono text-muted">0.873</td>
                  <td className="font-mono text-muted">0.743</td>
                  <td className="font-mono text-muted">5.962</td>
                  <td className="font-mono text-muted">AGPL-3.0</td>
                </tr>
                <tr>
                  <td className="text-muted">pymupdf4llm</td>
                  <td className="font-mono text-muted">0.732</td>
                  <td className="font-mono text-muted">0.885</td>
                  <td className="font-mono text-muted">0.401</td>
                  <td className="font-mono text-muted">0.412</td>
                  <td className="font-mono text-muted">0.091</td>
                  <td className="font-mono text-muted">AGPL-3.0</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Visual bars */}
          <div className="reveal mt-10 space-y-3 max-w-2xl">
            <p className="font-heading text-sm text-muted font-medium mb-4 uppercase tracking-wider">
              整体准确率
            </p>
            <div className="flex items-center gap-4">
              <span className="w-44 text-sm text-accent font-heading font-semibold truncate">
                opendataloader
              </span>
              <div className="flex-1 bg-border/30 rounded-full h-1.5">
                <div className="bench-bar" style={{ width: "90.7%" }}></div>
              </div>
              <span className="font-mono text-sm text-accent w-12 text-right">0.907</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-44 text-sm text-muted truncate">nutrient</span>
              <div className="flex-1 bg-border/30 rounded-full h-1.5">
                <div
                  className="bench-bar"
                  style={{ width: "88.5%", background: "linear-gradient(90deg, #60a5fa, #93c5fd)" }}
                ></div>
              </div>
              <span className="font-mono text-sm text-muted w-12 text-right">0.885</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-44 text-sm text-muted truncate">docling</span>
              <div className="flex-1 bg-border/30 rounded-full h-1.5">
                <div
                  className="bench-bar"
                  style={{ width: "88.2%", background: "linear-gradient(90deg, #60a5fa, #93c5fd)" }}
                ></div>
              </div>
              <span className="font-mono text-sm text-muted w-12 text-right">0.882</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-44 text-sm text-muted truncate">marker</span>
              <div className="flex-1 bg-border/30 rounded-full h-1.5">
                <div
                  className="bench-bar"
                  style={{ width: "86.1%", background: "linear-gradient(90deg, #60a5fa, #93c5fd)" }}
                ></div>
              </div>
              <span className="font-mono text-sm text-muted w-12 text-right">0.861</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-44 text-sm text-muted truncate">pymupdf4llm</span>
              <div className="flex-1 bg-border/30 rounded-full h-1.5">
                <div
                  className="bench-bar"
                  style={{ width: "73.2%", background: "linear-gradient(90deg, #8b90a7, #b0aea5)" }}
                ></div>
              </div>
              <span className="font-mono text-sm text-muted w-12 text-right">0.732</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MODE SELECTOR ============ */}
      <section className="py-24 bg-surface/50 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              应该使用哪种模式？
            </h2>
          </div>

          <div className="reveal overflow-x-auto">
            <table className="w-full data-table min-w-[800px]">
              <thead>
                <tr className="bg-card/60">
                  <th>文档类型</th>
                  <th>推荐模式</th>
                  <th>安装</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-white">标准数字 PDF</td>
                  <td>
                    <span className="tag bg-success/10 text-success text-xs">快速（默认）</span>
                  </td>
                  <td className="font-mono text-xs text-muted">pip install opendataloader-pdf</td>
                </tr>
                <tr>
                  <td className="text-white">复杂或嵌套表格</td>
                  <td>
                    <span className="tag bg-accent/10 text-accent text-xs">混合模式</span>
                  </td>
                  <td className="font-mono text-xs text-muted">
                    pip install "opendataloader-pdf[hybrid]"
                  </td>
                </tr>
                <tr>
                  <td className="text-white">扫描/图像 PDF</td>
                  <td>
                    <span className="tag bg-accent/10 text-accent text-xs">混合 + OCR</span>
                  </td>
                  <td className="font-mono text-xs text-muted">--force-ocr</td>
                </tr>
                <tr>
                  <td className="text-white">非英语扫描 PDF</td>
                  <td>
                    <span className="tag bg-accent/10 text-accent text-xs">混合 + OCR</span>
                  </td>
                  <td className="font-mono text-xs text-muted">
                    --ocr-engine &lt;engine&gt; --ocr-lang &lt;codes&gt;
                  </td>
                </tr>
                <tr>
                  <td className="text-white">数学公式</td>
                  <td>
                    <span className="tag bg-sky/10 text-sky text-xs">混合 + 公式</span>
                  </td>
                  <td className="font-mono text-xs text-muted">--enrich-formula</td>
                </tr>
                <tr>
                  <td className="text-white">需要描述的图表</td>
                  <td>
                    <span className="tag bg-sky/10 text-sky text-xs">混合 + 图片</span>
                  </td>
                  <td className="font-mono text-xs text-muted">--enrich-picture-description</td>
                </tr>
                <tr>
                  <td className="text-white">需要嵌套小节（RAG 分块）</td>
                  <td>
                    <span className="tag bg-accent/10 text-accent text-xs">混合 + 标题层级</span>
                  </td>
                  <td className="font-mono text-xs text-muted">--heading-hierarchy</td>
                </tr>
                <tr>
                  <td className="text-white">需要无障碍的无标签 PDF</td>
                  <td>
                    <span className="tag bg-success/10 text-success text-xs">自动标记</span>
                  </td>
                  <td className="font-mono text-xs text-muted">--format tagged-pdf</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============ QUICKSTART ============ */}
      <section id="quickstart" className="py-24 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              快速开始
            </h2>
            <p className="text-muted">Java 11+ · Python 3.11+ · Node.js · Java SDK</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Python */}
            <div className="reveal bento-card min-w-0 bg-card rounded-2xl border border-border/50 overflow-hidden">
              <div className="px-6 py-4 border-b border-border/40 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#3776ab]/20 flex items-center justify-center">
                  <span className="text-[#f7d44d] font-heading font-bold text-sm">Py</span>
                </div>
                <h3 className="font-heading font-semibold text-white">Python</h3>
              </div>
              <div className="code-block border-0 rounded-none">
                <pre className="font-mono text-[0.8rem] leading-7">
                  <code>
                    <span className="text-sky">pip install</span>{" "}
                    <span className="text-accent-light">-U opendataloader-pdf</span>
                    {"\n\n"}
                    <span className="text-muted">import</span>{" "}
                    <span className="text-white">opendataloader_pdf</span>
                    {"\n\n"}
                    opendataloader_pdf.<span className="text-sky">convert</span>({"\n"}
                    {"    "}
                    <span className="text-accent-light">input_path</span>=
                    <span className="text-success">[&quot;file1.pdf&quot;]</span>,{"\n"}
                    {"    "}
                    <span className="text-accent-light">output_dir</span>=
                    <span className="text-success">&quot;output/&quot;</span>,{"\n"}
                    {"    "}
                    <span className="text-accent-light">format</span>=
                    <span className="text-success">&quot;markdown,json&quot;</span>
                    {"\n"})
                  </code>
                </pre>
              </div>
            </div>

            {/* Node.js */}
            <div
              className="reveal bento-card min-w-0 bg-card rounded-2xl border border-border/50 overflow-hidden"
              style={{ transitionDelay: "0.1s" }}
            >
              <div className="px-6 py-4 border-b border-border/40 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#68a063]/20 flex items-center justify-center">
                  <span className="text-[#68a063] font-heading font-bold text-sm">JS</span>
                </div>
                <h3 className="font-heading font-semibold text-white">Node.js</h3>
              </div>
              <div className="code-block border-0 rounded-none">
                <pre className="font-mono text-[0.8rem] leading-7">
                  <code>
                    <span className="text-sky">npm install</span>{" "}
                    <span className="text-accent-light">@opendataloader/pdf</span>
                    {"\n\n"}
                    <span className="text-muted">import</span> {"{"}{" "}
                    <span className="text-white">convert</span> {"}"}{" "}
                    <span className="text-muted">from</span>{" "}
                    <span className="text-success">'@opendataloader/pdf'</span>;{"\n\n"}
                    <span className="text-muted">await</span>{" "}
                    <span className="text-sky">convert</span>(
                    <span className="text-success">['file1.pdf']</span>, {"{\n"}
                    {"    "}
                    <span className="text-accent-light">outputDir</span>:{" "}
                    <span className="text-success">'output/'</span>,{"\n"}
                    {"    "}
                    <span className="text-accent-light">format</span>:{" "}
                    <span className="text-success">'markdown,json'</span>
                    {"\n}"});
                  </code>
                </pre>
              </div>
            </div>

            {/* Java */}
            <div
              className="reveal bento-card min-w-0 bg-card rounded-2xl border border-border/50 overflow-hidden"
              style={{ transitionDelay: "0.2s" }}
            >
              <div className="px-6 py-4 border-b border-border/40 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#e76f00]/20 flex items-center justify-center">
                  <span className="text-[#e76f00] font-heading font-bold text-sm">J</span>
                </div>
                <h3 className="font-heading font-semibold text-white">Java</h3>
              </div>
              <div className="code-block border-0 rounded-none">
                <pre className="font-mono text-[0.8rem] leading-7">
                  <code>
                    <span className="text-muted">&lt;!-- Maven --&gt;</span>
                    {"\n"}
                    <span className="text-sky">&lt;dependency&gt;</span>
                    {"\n  "}
                    <span className="text-accent-light">&lt;groupId&gt;</span>
                    {"\n    "}
                    <span className="text-success">org.opendataloader</span>
                    {"\n  "}
                    <span className="text-accent-light">&lt;/groupId&gt;</span>
                    {"\n  "}
                    <span className="text-accent-light">&lt;artifactId&gt;</span>
                    {"\n    "}
                    <span className="text-success">opendataloader-pdf-core</span>
                    {"\n  "}
                    <span className="text-accent-light">&lt;/artifactId&gt;</span>
                    {"\n"}
                    <span className="text-sky">&lt;/dependency&gt;</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ HYBRID MODE ============ */}
      <section id="hybrid" className="py-24 bg-surface/50 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal mb-16">
            <span className="tag bg-accent/15 text-accent mb-4 inline-flex">#1 准确率</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              混合模式
            </h2>
            <p className="text-muted max-w-[65ch]">
              快速本地 Java 处理 + AI 后端。简单页面本地 0.02s，复杂页面路由到 AI 获得 90%+
              表格准确率。
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Workflow diagram */}
            <div className="reveal min-w-0">
              <div className="bg-card rounded-2xl border border-border/50 p-8">
                <h3 className="font-heading font-semibold text-white mb-8">处理流程</h3>
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-heading font-bold text-accent text-sm">1</span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white mb-1">启动后端服务器</p>
                      <div className="code-block mt-2">
                        <pre className="font-mono text-xs !p-3">
                          <code>opendataloader-pdf-hybrid --port 5002</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                  {/* Step 2 */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-sky/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-heading font-bold text-sky text-sm">2</span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white mb-1">处理 PDF</p>
                      <div className="code-block mt-2">
                        <pre className="font-mono text-xs !p-3">
                          <code>opendataloader-pdf --hybrid docling-fast file1.pdf folder/</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                  {/* Step 3 */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-success/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-heading font-bold text-success text-sm">3</span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-white mb-1">智能路由</p>
                      <p className="text-sm text-muted">
                        简单页面 → 本地处理 (0.02s)&nbsp;&nbsp;|&nbsp;&nbsp;复杂页面 → AI 后端
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hybrid features */}
            <div className="reveal min-w-0 space-y-4" style={{ transitionDelay: "0.1s" }}>
              <div className="bg-card rounded-2xl border border-border/50 p-6">
                <h4 className="font-heading font-semibold text-white mb-2">OCR — 扫描 PDF</h4>
                <p className="text-sm text-muted mb-3">
                  基于图像的 PDF，80+ 种语言，可选 EasyOCR、Tesseract、RapidOCR 等引擎
                </p>
                <div className="code-block">
                  <pre className="font-mono text-xs !p-3">
                    <code>opendataloader-pdf-hybrid --force-ocr --ocr-lang "ko,en"</code>
                  </pre>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border/50 p-6">
                <h4 className="font-heading font-semibold text-white mb-2">公式提取 — LaTeX</h4>
                <p className="text-sm text-muted mb-3">科学 PDF 中的数学公式</p>
                <div className="code-block">
                  <pre className="font-mono text-xs !p-3">
                    <code>opendataloader-pdf-hybrid --enrich-formula</code>
                  </pre>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border/50 p-6">
                <h4 className="font-heading font-semibold text-white mb-2">图表描述 — AI 生成</h4>
                <p className="text-sm text-muted mb-3">
                  为图表和图像生成描述，适用于 RAG 和替代文本
                </p>
                <div className="code-block">
                  <pre className="font-mono text-xs !p-3">
                    <code>opendataloader-pdf-hybrid --enrich-picture-description</code>
                  </pre>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border/50 p-6">
                <h4 className="font-heading font-semibold text-white mb-2">标题层级 — 嵌套小节</h4>
                <p className="text-sm text-muted mb-3">
                  从大纲、章节编号和视觉样式推断 H1–H6，便于 RAG 分块
                </p>
                <div className="code-block">
                  <pre className="font-mono text-xs !p-3">
                    <code>opendataloader-pdf-hybrid --heading-hierarchy</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ADVANCED ============ */}
      <section className="py-24 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              高级功能
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="reveal bento-card bg-card rounded-2xl border border-border/50 p-7">
              <div className="w-10 h-10 rounded-xl bg-success/15 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-success"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white mb-2">AI 安全</h3>
              <p className="text-sm text-muted leading-relaxed">
                自动过滤隐藏文本、页外内容、不可见图层等提示注入攻击。支持敏感数据清理。
              </p>
            </div>

            <div
              className="reveal bento-card bg-card rounded-2xl border border-border/50 p-7"
              style={{ transitionDelay: "0.08s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-sky/15 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-sky"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white mb-2">标签 PDF 支持</h3>
              <p className="text-sm text-muted leading-relaxed">
                当 PDF 具有结构标签时，提取作者预期的确切布局 —
                标题、列表、表格和阅读顺序从源文件保留。
              </p>
            </div>

            <div
              className="reveal bento-card bg-card rounded-2xl border border-border/50 p-7"
              style={{ transitionDelay: "0.16s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-[#a78bfa]/15 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-[#a78bfa]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white mb-2">LangChain 集成</h3>
              <p className="text-sm text-muted leading-relaxed">
                官方 LangChain 文档加载器集成，直接用于 RAG 管道。一行安装即可使用。
              </p>
            </div>

            <div
              className="reveal bento-card bg-card rounded-2xl border border-border/50 p-7"
              style={{ transitionDelay: "0.08s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white mb-2">极速性能</h3>
              <p className="text-sm text-muted leading-relaxed">
                本地模式 CPU 每秒 60+ 页 (0.02s/页)。混合模式 2+ 页/秒。无需 GPU，8+ 核机器吞吐量超
                100 页/秒。
              </p>
            </div>

            <div
              className="reveal bento-card bg-card rounded-2xl border border-border/50 p-7"
              style={{ transitionDelay: "0.16s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-warn/15 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-warn"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white mb-2">多栏布局</h3>
              <p className="text-sm text-muted leading-relaxed">
                XY-Cut++ 阅读顺序分析，正确排序多栏页面、侧边栏和混合布局，无需配置。
              </p>
            </div>

            <div
              className="reveal bento-card bg-card rounded-2xl border border-border/50 p-7"
              style={{ transitionDelay: "0.24s" }}
            >
              <div className="w-10 h-10 rounded-xl bg-success/15 flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5 text-success"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-white mb-2">完全本地运行</h3>
              <p className="text-sm text-muted leading-relaxed">
                100% 本地运行，无 API
                调用，无数据传输。文档永远不会离开您的环境。适合法律、医疗和金融文档。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ACCESSIBILITY ============ */}
      <section id="accessibility" className="py-24 bg-surface/50 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal mb-16">
            <span className="tag bg-warn/15 text-warn mb-4 inline-flex">PDF 无障碍</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              自动化 PDF 无障碍
            </h2>
            <p className="text-muted max-w-[65ch]">
              与 <strong className="text-white">PDF Association</strong> 和{" "}
              <strong className="text-white">Dual Lab</strong>（veraPDF 开发者）协作构建。遵循
              Well-Tagged PDF 规范，使用 veraPDF 验证。
            </p>
          </div>

          {/* Pipeline */}
          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="bg-card rounded-2xl border border-border/50 p-6 relative">
              <span className="font-heading font-bold text-accent/30 text-4xl absolute top-4 right-5">
                01
              </span>
              <h4 className="font-heading font-semibold text-white mb-2">审计</h4>
              <p className="text-sm text-muted">读取现有 PDF 标签，检测无标签 PDF</p>
              <span className="tag bg-success/10 text-success text-xs mt-3">已发布</span>
            </div>
            <div className="bg-card rounded-2xl border border-border/50 p-6 relative">
              <span className="font-heading font-bold text-accent/30 text-4xl absolute top-4 right-5">
                02
              </span>
              <h4 className="font-heading font-semibold text-white mb-2">自动标记</h4>
              <p className="text-sm text-muted">为无标签 PDF 生成结构标签 → 标签 PDF</p>
              <span className="tag bg-success/10 text-success text-xs mt-3">
                已发布 · Apache 2.0
              </span>
            </div>
            <div className="bg-card rounded-2xl border border-border/50 p-6 relative">
              <span className="font-heading font-bold text-accent/30 text-4xl absolute top-4 right-5">
                03
              </span>
              <h4 className="font-heading font-semibold text-white mb-2">导出 PDF/UA</h4>
              <p className="text-sm text-muted">转换为 PDF/UA-1 或 PDF/UA-2 合规文件</p>
              <span className="tag bg-[#a78bfa]/10 text-[#a78bfa] text-xs mt-3">企业版</span>
            </div>
            <div className="bg-card rounded-2xl border border-border/50 p-6 relative">
              <span className="font-heading font-bold text-accent/30 text-4xl absolute top-4 right-5">
                04
              </span>
              <h4 className="font-heading font-semibold text-white mb-2">可视化编辑</h4>
              <p className="text-sm text-muted">无障碍工作室 — 审查和修复标签</p>
              <span className="tag bg-[#a78bfa]/10 text-[#a78bfa] text-xs mt-3">企业版</span>
            </div>
          </div>

          {/* Auto-tagging usage */}
          <div className="reveal bg-card rounded-2xl border border-border/50 p-7 mb-6">
            <h3 className="font-heading font-semibold text-white mb-2">
              自动标记：无标签 PDF → 标签 PDF
            </h3>
            <p className="text-sm text-muted mb-4">
              生成带结构标签（标题、段落、列表、表格、阅读顺序）的屏幕阅读器可读 PDF，Apache 2.0
              免费。
            </p>
            <div className="code-block">
              <pre className="font-mono text-xs !p-4">
                <code>opendataloader-pdf --format tagged-pdf file1.pdf file2.pdf folder/</code>
              </pre>
            </div>
          </div>

          {/* Standards & collab */}
          <div className="reveal bg-card rounded-2xl border border-border/50 p-7">
            <h3 className="font-heading font-semibold text-white mb-5">标准与验证</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-heading font-medium mb-2">
                  规范
                </p>
                <p className="text-sm text-white">PDF Association 的 Well-Tagged PDF</p>
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-heading font-medium mb-2">
                  验证
                </p>
                <p className="text-sm text-white">veraPDF — 行业参考验证器</p>
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-heading font-medium mb-2">
                  协作
                </p>
                <p className="text-sm text-white">PDF Association + Dual Lab</p>
              </div>
              <div>
                <p className="text-xs text-muted uppercase tracking-wider font-heading font-medium mb-2">
                  许可证
                </p>
                <p className="text-sm text-white">自动标记 Apache 2.0 免费</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ROADMAP ============ */}
      <section className="py-24 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              路线图
            </h2>
          </div>

          <div className="reveal max-w-3xl mx-auto space-y-4">
            <div className="flex items-center gap-5 bg-card rounded-xl border border-border/50 p-5">
              <span className="tag bg-sky/10 text-sky text-xs flex-shrink-0">Q2-Q3</span>
              <div>
                <p className="font-heading font-semibold text-white text-sm">Hancom Data Loader</p>
                <p className="text-xs text-muted">企业 AI 文档分析、客户定制模型、VLM 图表理解</p>
              </div>
            </div>
            <div className="flex items-center gap-5 bg-card rounded-xl border border-border/50 p-5">
              <span className="tag bg-success/10 text-success text-xs flex-shrink-0">Q3 2026</span>
              <div>
                <p className="font-heading font-semibold text-white text-sm">结构验证</p>
                <p className="text-xs text-muted">验证 PDF 标签树</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" className="py-24 bg-surface/50 border-t border-border/30">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="reveal text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              常见问题
            </h2>
          </div>

          <div className="reveal space-y-2">
            <div className={`faq-item border-b border-border/40 ${openFaq === 0 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 0}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(0)}
              >
                <span className="font-heading font-semibold text-white pr-4">
                  什么是 RAG 的最佳 PDF 解析器？
                </span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  OpenDataLoader 专为 RAG 设计 — 输出带边界框的结构化 JSON，使用 XY-Cut++
                  处理多栏布局，本地运行无需 GPU。混合模式基准测试整体排名第一（0.907）。
                </p>
              </div>
            </div>

            <div className={`faq-item border-b border-border/40 ${openFaq === 1 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 1}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(1)}
              >
                <span className="font-heading font-semibold text-white pr-4">
                  它与 docling、marker 相比如何？
                </span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  整体排名第一（0.907）。docling (0.882) 缺乏边界框和 AI 安全过滤。marker (0.861)
                  需要 GPU 且速度慢 1000 倍。pymupdf4llm (0.732)
                  表格和标题准确率较差。OpenDataLoader
                  是唯一结合确定性本地提取、边界框和提示注入保护的解析器。
                </p>
              </div>
            </div>

            <div className={`faq-item border-b border-border/40 ${openFaq === 2 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 2}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(2)}
              >
                <span className="font-heading font-semibold text-white pr-4">
                  可以完全本地运行吗？
                </span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  100% 本地运行，无 API
                  调用，无数据传输。文档永远不会离开您的环境。混合模式后端也在本地运行。适合法律、医疗和金融文档。
                </p>
              </div>
            </div>

            <div className={`faq-item border-b border-border/40 ${openFaq === 3 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 3}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(3)}
              >
                <span className="font-heading font-semibold text-white pr-4">
                  支持中文/日文/韩文文档吗？
                </span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  数字 PDF 文本提取开箱即用。扫描 PDF 使用混合模式 +{" "}
                  <code className="font-mono text-accent text-xs">
                    --force-ocr --ocr-lang "ko,en"
                  </code>
                  （或 ja、ch_sim、ch_tra），并可在样本文档上比较不同 OCR 引擎的结果。
                </p>
              </div>
            </div>

            <div className={`faq-item border-b border-border/40 ${openFaq === 4 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 4}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(4)}
              >
                <span className="font-heading font-semibold text-white pr-4">它有多快？</span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  本地模式 CPU 每秒 60+ 页 (0.02s/页)。混合模式每秒 2+ 页 (0.46s/页)。无需 GPU。8+
                  核机器多进程批处理吞吐量超 100 页/秒。
                </p>
              </div>
            </div>

            <div className={`faq-item border-b border-border/40 ${openFaq === 5 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 5}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(5)}
              >
                <span className="font-heading font-semibold text-white pr-4">
                  OpenDataLoader PDF 是免费的吗？
                </span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  核心库在 Apache 2.0 下开源 — 可免费用于商业用途。包括所有提取功能、AI
                  安全过滤器、标签 PDF 支持和自动标记。企业附加组件（PDF/UA
                  导出、无障碍工作室）另行提供。
                </p>
              </div>
            </div>

            <div className={`faq-item border-b border-border/40 ${openFaq === 6 ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={openFaq === 6}
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => toggleFaq(6)}
              >
                <span className="font-heading font-semibold text-white pr-4">
                  如何使 PDF 符合 EAA 合规性？
                </span>
                <svg
                  className="faq-chevron w-5 h-5 text-muted flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                <p className="text-sm text-muted leading-relaxed pb-5">
                  完整工作流程：审计 → 自动标记 → 标签 PDF → PDF/UA 导出。遵循 Well-Tagged PDF
                  规范并使用 veraPDF 验证。自动标记在 Apache 2.0 下开源。PDF/UA 导出为企业附加组件。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ DOCS ============ */}
      <section className="py-24 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="reveal text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl tracking-tighter text-white mb-4">
              文档
            </h2>
          </div>

          <div className="reveal grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <a
              href="#/docs/quick-start-python"
              className="group bg-card rounded-xl border border-border/50 p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-heading font-semibold text-white text-sm group-hover:text-accent transition-colors">
                Python 快速开始
              </p>
              <p className="text-xs text-muted mt-1">安装和使用指南</p>
            </a>
            <a
              href="#/docs/quick-start-nodejs"
              className="group bg-card rounded-xl border border-border/50 p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-heading font-semibold text-white text-sm group-hover:text-accent transition-colors">
                Node.js 快速开始
              </p>
              <p className="text-xs text-muted mt-1">JavaScript/TypeScript 集成</p>
            </a>
            <a
              href="#/docs/quick-start-java"
              className="group bg-card rounded-xl border border-border/50 p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-heading font-semibold text-white text-sm group-hover:text-accent transition-colors">
                Java 快速开始
              </p>
              <p className="text-xs text-muted mt-1">Maven 依赖和 API</p>
            </a>
            <a
              href="#/docs/json-schema"
              className="group bg-card rounded-xl border border-border/50 p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-heading font-semibold text-white text-sm group-hover:text-accent transition-colors">
                JSON 架构参考
              </p>
              <p className="text-xs text-muted mt-1">输出格式详细文档</p>
            </a>
            <a
              href="#/docs/hybrid-mode"
              className="group bg-card rounded-xl border border-border/50 p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-heading font-semibold text-white text-sm group-hover:text-accent transition-colors">
                混合模式指南
              </p>
              <p className="text-xs text-muted mt-1">AI 后端配置</p>
            </a>
            <a
              href="#/docs/accessibility-compliance"
              className="group bg-card rounded-xl border border-border/50 p-5 hover:border-accent/40 transition-colors"
            >
              <p className="font-heading font-semibold text-white text-sm group-hover:text-accent transition-colors">
                PDF 无障碍
              </p>
              <p className="text-xs text-muted mt-1">EAA、ADA 合规指南</p>
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="py-16 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="font-heading font-bold text-white tracking-tight">
                OpenDataLoader PDF
              </span>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted">
              <a
                href="https://github.com/opendataloader-project/opendataloader-pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
              <a
                href="https://pypi.org/project/opendataloader-pdf/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                PyPI
              </a>
              <a
                href="https://www.npmjs.com/package/@opendataloader/pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                npm
              </a>
              <a
                href="https://opendataloader.org/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                联系我们
              </a>
            </div>

            <p className="text-xs text-muted/60">Apache License 2.0</p>
          </div>
        </div>
      </footer>
    </>
  );
}
