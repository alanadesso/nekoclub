import Image from "next/image";
import type { News } from "@/lib/db";
import ShareButton from "@/components/ShareButton";

function relativeDate(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// `photo` is a decorative cat photo from TheCatAPI (fail-soft); when absent the
// card degrades to its original text-only layout.
export default function NewsCard({ item, photo }: { item: News; photo?: string }) {
  // Plain-text paragraphs; React escapes content, so no raw HTML is injected.
  const paragraphs = item.summary_md.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <article className="sticker-card tape bg-surface p-5 flex flex-col gap-2">
      {photo && (
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border-2 border-border">
          <Image src={photo} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" unoptimized />
        </div>
      )}
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        {item.source_name && <span className="sticker-chip">{item.source_name}</span>}
        {item.published_at && <span>{relativeDate(item.published_at)}</span>}
      </div>
      <h2 className="font-display text-2xl font-bold leading-tight">{item.headline}</h2>
      <div className="text-sm text-foreground/80 flex flex-col gap-2">
        {paragraphs.map((p, i) => (
          <p key={i} className="break-words">{p}</p>
        ))}
      </div>
      <div className="mt-1 flex items-center justify-between gap-2 flex-wrap">
        <a
          href={item.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-primary hover:underline w-fit"
        >
          Read more →
        </a>
        <ShareButton menu title={item.headline} text={`${item.headline} 🐾`} url={item.source_url} />
      </div>
    </article>
  );
}
