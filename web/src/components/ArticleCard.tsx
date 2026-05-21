import Image from "next/image";
import type { Article } from "@/lib/supabase";
import { renderMarkdownLite } from "@/lib/markdown";

// `photo` is a decorative cat photo from TheCatAPI (fail-soft); when absent the
// card degrades to its original text-only layout.
export default function ArticleCard({ article, photo }: { article: Article; photo?: string }) {
  return (
    <article className="rounded-xl border border-black/10 dark:border-white/15 p-6 flex flex-col gap-3">
      {photo && (
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg">
          <Image src={photo} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 720px" unoptimized />
        </div>
      )}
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
