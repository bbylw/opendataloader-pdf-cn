import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import diff from "highlight.js/lib/languages/diff";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import plaintext from "highlight.js/lib/languages/plaintext";
import python from "highlight.js/lib/languages/python";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import yaml from "highlight.js/lib/languages/yaml";
import { Marked, type Tokens } from "marked";

hljs.registerLanguage("bash", bash);
hljs.registerLanguage("diff", diff);
hljs.registerLanguage("java", java);
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("json", json);
hljs.registerLanguage("plaintext", plaintext);
hljs.registerLanguage("python", python);
hljs.registerLanguage("typescript", typescript);
hljs.registerLanguage("xml", xml);
hljs.registerLanguage("yaml", yaml);

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

const marked = new Marked({
  gfm: true,
  renderer: {
    code({ text, lang }: Tokens.Code) {
      const language = (lang ?? "").split(/\s+/)[0];
      const highlighted =
        language && hljs.getLanguage(language)
          ? hljs.highlight(text, { language }).value
          : hljs.highlight(text, { language: "plaintext" }).value;

      const label = language
        ? `<span class="font-mono text-[0.65rem] uppercase tracking-wider text-muted/60">${language}</span>`
        : "";

      const toolbar = `<div class="absolute right-2.5 top-2.5 flex items-center gap-2 rounded-lg bg-ink/70 px-1.5 py-1 opacity-100 backdrop-blur transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">${label}<button type="button" data-copy class="cursor-pointer rounded-md border border-border/60 bg-card/80 px-2 py-0.5 font-mono text-[0.65rem] text-muted transition-colors hover:border-accent/50 hover:text-white">复制</button></div>`;

      return `<div class="code-block group relative"><pre><code class="hljs language-${language || "plaintext"}">${highlighted}</code></pre>${toolbar}</div>`;
    },
    heading({ tokens, depth }: Tokens.Heading) {
      const text = this.parser.parseInline(tokens);
      const id = slugifyHeading(text.replace(/<[^>]+>/g, ""));
      return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true"></a>${text}</h${depth}>`;
    },
    link({ href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens);
      const isExternal = /^https?:\/\//.test(href);
      const titleAttribute = title ? ` title="${title}"` : "";
      const externalAttributes = isExternal ? ' target="_blank" rel="noreferrer"' : "";
      return `<a href="${href}"${titleAttribute}${externalAttributes}>${text}</a>`;
    },
    table({ header, rows }: Tokens.Table) {
      const headerCells = header
        .map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`)
        .join("");
      const bodyRows = rows
        .map(
          (row) =>
            `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join("")}</tr>`,
        )
        .join("");
      return `<div class="overflow-x-auto"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>`;
    },
  },
});

export type Heading = {
  id: string;
  text: string;
  depth: number;
};

export function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];
  let inFence = false;

  for (const line of markdown.split("\n")) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.*)$/.exec(line);
    if (!match) continue;

    const text = match[2].trim();
    headings.push({
      id: slugifyHeading(text.replace(/[`*_]/g, "")),
      text,
      depth: match[1].length,
    });
  }

  return headings;
}

export function renderMarkdown(markdown: string): string {
  return marked.parse(markdown, { async: false });
}
