import Image from "next/image";
import type { ScoredItem } from "@/lib/db";
import GifCard from "@/components/GifCard";
import BoopButton from "@/components/BoopButton";
import ShareButton from "@/components/ShareButton";

/**
 * Sticker card for a curated item, by media_type:
 * - video → trusted oEmbed iframe (fixed aspect; embeds never enter masonry columns)
 * - gif   → GifCard (client: still-first, animates in view, reduced-motion opt-in)
 * - image → next/image with the item's true aspect ratio when width/height exist
 *   (masonry-friendly: the card takes the photo's natural shape).
 * Embed rows that carry a thumbnail render as plain images (e.g. Pinterest pins).
 */
export default function ContentCard({
  row,
  eager = false,
}: {
  row: ScoredItem;
  eager?: boolean;
}) {
  const item = row.items;
  const isGif = item.media_type === "gif";
  const ratio = item.width && item.height ? item.width / item.height : undefined;
  const alt = row.ai_title ?? item.title;
  // Pinterest-style rows store an anchor in embed_html; when they also carry a
  // thumbnail we show the image directly (lighter + masonry-safe).
  const imageSrc = item.embed_html ? item.thumbnail : item.url;
  const showEmbed = Boolean(item.embed_html) && !item.thumbnail;

  return (
    <article className="sticker-card bg-surface overflow-hidden flex flex-col">
      {isGif ? (
        <div className="relative border-b-[3px] border-border">
          <GifCard
            url={item.url}
            thumbnail={item.thumbnail}
            alt={alt}
            width={item.width}
            height={item.height}
          />
          <BoopButton boopKey={`${item.source}:${item.external_id}`} />
        </div>
      ) : showEmbed ? (
        // Trusted official embeds (YouTube/TikTok/Instagram/Pinterest), hydrated
        // client-side by their widget scripts. Iframes are scaled to fill the card.
        <div className="aspect-video bg-surface-2 border-b-[3px] border-border">
          <div
            className="w-full h-full overflow-auto [&>iframe]:w-full [&>iframe]:h-full"
            dangerouslySetInnerHTML={{ __html: item.embed_html! }}
          />
        </div>
      ) : (
        <div
          className={`relative bg-surface-2 border-b-[3px] border-border ${ratio ? "" : "aspect-video"}`}
          style={ratio ? { aspectRatio: ratio } : undefined}
        >
          <Image
            src={imageSrc ?? item.url}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            priority={eager}
            loading={eager ? "eager" : "lazy"}
          />
          <BoopButton boopKey={`${item.source}:${item.external_id}`} />
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-bold leading-tight">{alt}</h3>
          {row.viral_potential != null && (
            <span className="sticker-chip shrink-0 bg-secondary text-[#14215A] border-[#14215A]">
              🔥 {row.viral_potential}
            </span>
          )}
        </div>
        {row.ai_blurb && <p className="text-sm text-foreground/75">{row.ai_blurb}</p>}
        <div className="mt-1 flex items-center justify-between gap-2 flex-wrap">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {item.source}
          </span>
          <ShareButton
            menu
            title={alt}
            text={`${alt} 🐾 via NekoClub`}
            url={item.permalink ?? item.url}
            media={item.thumbnail ?? (item.media_type === "image" ? item.url : undefined)}
          />
          {item.author &&
            (item.permalink ? (
              <a
                href={item.permalink}
                target="_blank"
                rel="noopener nofollow"
                className="font-mono text-[11px] text-muted hover:text-primary hover:underline"
              >
                by {item.author} ↗
              </a>
            ) : (
              <span className="font-mono text-[11px] text-muted">by {item.author}</span>
            ))}
        </div>
      </div>
    </article>
  );
}
