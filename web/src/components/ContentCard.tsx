import Image from "next/image";
import type { ScoredItem } from "@/lib/supabase";

/** Renders a curated item by media_type: video -> oEmbed iframe, image -> next/image. */
export default function ContentCard({ row }: { row: ScoredItem }) {
  const item = row.items;
  return (
    <article className="rounded-xl border border-black/10 dark:border-white/15 overflow-hidden flex flex-col">
      <div className="aspect-video bg-black/5 dark:bg-white/5">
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
      <div className="p-4 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-semibold leading-tight">{row.ai_title ?? item.title}</h2>
          {row.viral_potential != null && (
            <span className="shrink-0 text-xs rounded-full bg-pink-100 text-pink-700 px-2 py-0.5 dark:bg-pink-900/40 dark:text-pink-200">
              🔥 {row.viral_potential}
            </span>
          )}
        </div>
        {row.ai_blurb && <p className="text-sm opacity-70">{row.ai_blurb}</p>}
        <span className="mt-1 text-[11px] uppercase tracking-wide opacity-40">{item.source}</span>
      </div>
    </article>
  );
}
