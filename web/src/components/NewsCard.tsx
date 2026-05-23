import Image from "next/image";
import type { News } from "@/lib/supabase";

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
    <article className="dither-frame rounded-md bg-surface p-5 flex flex-col gap-2">
      {photo && (
        <div className="relative aspect-[3/2] w-full overflow-hidden rounded-sm border-2 border-border">
          <Image src={photo} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" unoptimized />
        </div>
      )}
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/55">
        {item.source_name && <span>{item.source_name}</span>}
        {item.source_name && item.published_at && <span>·</span>}
        {item.published_at && <span>{relativeDate(item.published_at)}</span>}
      </div>
      <h2 className="font-display text-2xl font-semibold leading-tight">{item.headline}</h2>
      <div className="text-sm text-foreground/80 flex flex-col gap-2">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <a
        href={item.source_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 text-sm font-semibold text-primary hover:underline w-fit"
      >
        Read more →
      </a>
    </article>
  );
}
