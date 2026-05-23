import Image from "next/image";
import type { Article } from "@/lib/supabase";
import { renderMarkdownLite } from "@/lib/markdown";

// `photo` is a decorative cat photo from TheCatAPI (fail-soft); when absent the
// card degrades to its original text-only layout.
export default function ArticleCard({ article, photo }: { article: Article; photo?: string }) {
  return (
    <article className="dither-frame rounded-md bg-surface p-6 flex flex-col gap-3">
      {photo && (
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm border-2 border-border">
          <Image src={photo} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 720px" unoptimized />
        </div>
      )}
      <h2 className="font-display text-2xl font-semibold">{article.title}</h2>
      <div
        className="prose-sm flex flex-col gap-3 leading-relaxed [&_p]:opacity-90"
        dangerouslySetInnerHTML={{ __html: renderMarkdownLite(article.body_md) }}
      />
      <a
        href={article.source_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-semibold text-primary hover:underline w-fit"
      >
        Source →
      </a>
    </article>
  );
}
