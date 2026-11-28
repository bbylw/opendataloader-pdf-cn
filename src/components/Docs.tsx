import { useEffect, useMemo, useRef, useState } from "react";
import { DOC_GROUPS, DOCS, getDoc } from "../content/docs";
import { extractHeadings, renderMarkdown } from "../lib/markdown";

type DocsProps = {
  slug: string;
};

function DocLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={`block rounded-lg px-3 py-1.5 text-sm transition-colors ${
        active
          ? "bg-accent/15 font-semibold text-accent-light"
          : "text-muted hover:bg-card hover:text-white"
      }`}
    >
      {children}
    </a>
  );
}

export default function Docs({ slug }: DocsProps) {
  const doc = getDoc(slug) ?? DOCS[0];
  const [query, setQuery] = useState("");
  const contentRef = useRef<HTMLElement>(null);

  const headings = useMemo(() => extractHeadings(doc.body), [doc.body]);
  const html = useMemo(() => renderMarkdown(doc.body), [doc.body]);

  const index = DOCS.findIndex((item) => item.slug === doc.slug);
  const previous = index > 0 ? DOCS[index - 1] : undefined;
  const next = index < DOCS.length - 1 ? DOCS[index + 1] : undefined;

  const groups = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return DOC_GROUPS;
    return DOC_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.title.toLowerCase().includes(normalized) ||
          item.description.toLowerCase().includes(normalized),
      ),
    })).filter((group) => group.items.length > 0);
  }, [query]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [doc.slug]);

  useEffect(() => {
    document.title = `${doc.title} — OpenDataLoader PDF 文档`;
    return () => {
      document.title = "OpenDataLoader PDF — 面向 AI 数据的 PDF 解析器";
    };
  }, [doc.title]);

  const handleContentClick = (event: React.MouseEvent<HTMLElement>) => {
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href") ?? "";
    if (href.startsWith("#/")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-dvh bg-ink">
      <header className="sticky top-0 z-40 border-b border-border/40 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 lg:px-6">
          <a href="#/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
              <svg
                className="h-4 w-4 text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-heading font-bold tracking-tight text-white">
              OpenDataLoader
              <span className="ml-1.5 text-xs font-medium text-muted">文档</span>
            </span>
          </a>

          <div className="relative ml-auto w-full max-w-xs">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
            </svg>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索文档"
              aria-label="搜索文档"
              className="w-full rounded-lg border border-border/60 bg-card/60 py-2 pl-9 pr-3 text-sm text-white placeholder:text-muted/70 focus:border-accent/50 focus:outline-none"
            />
          </div>

          <a
            href="#/"
            className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-white sm:flex"
          >
            返回首页
          </a>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px] gap-10 px-4 lg:px-6">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 overflow-y-auto py-10 lg:block">
          <nav className="space-y-7">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="mb-2 px-3 font-heading text-xs font-semibold uppercase tracking-wider text-muted/70">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((item) => (
                    <DocLink
                      key={item.slug}
                      href={`#/docs/${item.slug}`}
                      active={item.slug === doc.slug}
                    >
                      {item.title}
                    </DocLink>
                  ))}
                </div>
              </div>
            ))}
            {groups.length === 0 && (
              <p className="px-3 text-sm text-muted">没有找到匹配的文档。</p>
            )}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 py-10">
          <details className="mb-6 rounded-xl border border-border/50 bg-card/50 p-4 lg:hidden">
            <summary className="cursor-pointer font-heading text-sm font-semibold text-white">
              文档目录
            </summary>
            <div className="mt-4 space-y-3">
              {groups.map((group) => (
                <div key={group.title}>
                  <p className="mb-1 text-xs uppercase tracking-wider text-muted/70">
                    {group.title}
                  </p>
                  {group.items.map((item) => (
                    <DocLink
                      key={item.slug}
                      href={`#/docs/${item.slug}`}
                      active={item.slug === doc.slug}
                    >
                      {item.title}
                    </DocLink>
                  ))}
                </div>
              ))}
            </div>
          </details>

          <article
            ref={contentRef}
            onClick={handleContentClick}
            className="docs-prose prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <nav className="mt-14 grid gap-3 border-t border-border/40 pt-8 sm:grid-cols-2">
            {previous ? (
              <a
                href={`#/docs/${previous.slug}`}
                className="group rounded-xl border border-border/50 bg-card/40 p-4 transition-colors hover:border-accent/40"
              >
                <span className="text-xs text-muted">上一篇</span>
                <p className="mt-1 font-heading font-semibold text-white group-hover:text-accent-light">
                  {previous.title}
                </p>
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a
                href={`#/docs/${next.slug}`}
                className="group rounded-xl border border-border/50 bg-card/40 p-4 text-right transition-colors hover:border-accent/40 sm:col-start-2"
              >
                <span className="text-xs text-muted">下一篇</span>
                <p className="mt-1 font-heading font-semibold text-white group-hover:text-accent-light">
                  {next.title}
                </p>
              </a>
            )}
          </nav>

          <p className="mt-8 text-xs text-muted/60">
            内容整理自{" "}
            <a
              href="https://opendataloader.org/docs"
              target="_blank"
              rel="noreferrer"
              className="text-muted underline underline-offset-2 hover:text-white"
            >
              opendataloader.org/docs
            </a>
            ，以中文呈现。
          </p>
        </main>

        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 overflow-y-auto py-10 xl:block">
          <p className="mb-3 px-3 font-heading text-xs font-semibold uppercase tracking-wider text-muted/70">
            本页目录
          </p>
          <div className="space-y-0.5 border-l border-border/50">
            {headings.map((heading) => (
              <button
                key={heading.id}
                type="button"
                onClick={() =>
                  document
                    .getElementById(heading.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className={`block w-full border-l-2 py-1 text-left text-sm transition-colors hover:text-white ${
                  heading.depth === 3
                    ? "-ml-px border-transparent pl-6 text-muted/80"
                    : "-ml-px border-transparent pl-4 text-muted"
                }`}
              >
                {heading.text}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
