import type { Article } from "@/lib/supabase";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Minimal Markdown -> HTML for trusted, self-generated article bodies: paragraphs,
 *  **bold**, and [text](url) links. Avoids pulling in a markdown library. */
function renderMarkdownLite(md: string): string {
  return md
    .split(/\n{2,}/)
    .map((para) => {
      const html = escapeHtml(para.trim())
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(
          /\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,
          '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline">$1</a>',
        )
        .replace(/\n/g, "<br/>");
      return `<p>${html}</p>`;
    })
    .join("");
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="rounded-xl border border-black/10 dark:border-white/15 p-6 flex flex-col gap-3">
      <h2 className="text-xl font-bold">{article.title}</h2>
      <div
        className="prose-sm flex flex-col gap-3 leading-relaxed [&_p]:opacity-90"
        dangerouslySetInnerHTML={{ __html: renderMarkdownLite(article.body_md) }}
      />
      <a
        href={article.source_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-pink-600 dark:text-pink-300 hover:underline w-fit"
      >
        Source →
      </a>
    </article>
  );
}
