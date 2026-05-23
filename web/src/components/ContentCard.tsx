import Image from "next/image";
import type { ScoredItem } from "@/lib/supabase";

/** Renders a curated item by media_type: video -> oEmbed iframe, image -> next/image. */
export default function ContentCard({ row }: { row: ScoredItem }) {
  const item = row.items;
  return (
    <article className="dither-frame rounded-md bg-surface overflow-hidden flex flex-col">
      <div className="aspect-video bg-surface-2 border-b-2 border-border">
        {item.embed_html ? (
          // Trusted official embeds (YouTube/TikTok/Instagram/Pinterest), hydrated
          // client-side by their widget scripts. Iframes are scaled to fill the card.
          <div
            className="w-full h-full overflow-auto [&>iframe]:w-full [&>iframe]:h-full"
            dangerouslySetInnerHTML={{ __html: item.embed_html }}
          />
        ) : (
          <Image
            src={item.url}
            alt={row.ai_title ?? item.title}
            width={480}
            height={270}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="p-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold leading-tight">
            {row.ai_title ?? item.title}
          </h3>
          {row.viral_potential != null && (
            <span className="shrink-0 font-mono text-xs rounded-sm border border-border bg-warning/15 text-warning px-2 py-0.5 font-semibold">
              🔥 {row.viral_potential}
            </span>
          )}
        </div>
        {row.ai_blurb && <p className="text-sm text-foreground/75">{row.ai_blurb}</p>}
        <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/50">
          {item.source}
        </span>
      </div>
    </article>
  );
}
