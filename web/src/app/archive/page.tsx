import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllItems, countItems, type Item } from "@/lib/db";

export const metadata: Metadata = {
  title: "Content Archive — all cat photos, GIFs & videos | NekoClub",
  description:
    "Browse every piece of cat content curated by NekoClub's AI agents — photos, GIFs, and video links, newest first.",
  openGraph: {
    title: "NekoClub Archive 🐱",
    description: "Every curated cat photo, GIF and video link, newest first.",
    type: "website",
  },
};

const PAGE_SIZE = 48;

// Single card for the archive grid. Video items: thumbnail + "Watch →" link-out.
// Images/GIFs: show the thumbnail or direct url via next/image. NO live iframes.
function ArchiveCard({ item }: { item: Item }) {
  const thumb = item.thumbnail ?? (item.media_type !== "video" ? item.url : null);
  const isVideo = item.media_type === "video";
  const displayTitle = item.title;

  return (
    <article
      className="sticker-card bg-surface overflow-hidden flex flex-col"
      data-testid="archive-card"
    >
      <div className="relative aspect-[4/3] bg-surface-2 border-b-2 border-border overflow-hidden">
        {thumb ? (
          <Image
            src={thumb}
            alt={displayTitle}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full grid place-items-center text-4xl" aria-hidden>
            {isVideo ? "🎬" : "🐱"}
          </div>
        )}
        {isVideo && (
          <span className="absolute top-2 right-2 sticker-chip bg-[#14215A] text-[#f1effa] border-[#f1effa] text-[9px]">
            Video
          </span>
        )}
        {item.media_type === "gif" && (
          <span className="absolute top-2 right-2 sticker-chip bg-primary text-white border-[#14215A] text-[9px]">
            GIF
          </span>
        )}
      </div>
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <p className="text-sm font-medium leading-snug line-clamp-2">{displayTitle}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted truncate">
            {item.source}
          </span>
          {isVideo ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener nofollow"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary hover:underline shrink-0"
            >
              Watch →
            </a>
          ) : item.permalink ? (
            <a
              href={item.permalink}
              target="_blank"
              rel="noopener nofollow"
              className="font-mono text-[10px] text-muted hover:text-primary hover:underline shrink-0"
            >
              {item.author ? `by ${item.author} ↗` : "Source ↗"}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function Pagination({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav className="mt-12 flex items-center justify-center gap-3" aria-label="Archive pagination">
      {currentPage > 1 && (
        <Link
          href={currentPage === 2 ? "/archive" : `/archive/page/${currentPage - 1}`}
          className="sticker-chip bg-surface hover:bg-secondary hover:text-[#14215A] hover:border-[#14215A] transition-colors"
        >
          ← Prev
        </Link>
      )}
      <span className="font-mono text-xs text-foreground/55">
        page {currentPage} of {totalPages}
      </span>
      {currentPage < totalPages && (
        <Link
          href={`/archive/page/${currentPage + 1}`}
          className="sticker-chip bg-surface hover:bg-secondary hover:text-[#14215A] hover:border-[#14215A] transition-colors"
        >
          Next →
        </Link>
      )}
    </nav>
  );
}

export default function ArchivePage() {
  const total = countItems();
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const items = getAllItems(0, PAGE_SIZE);

  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Full archive
      </p>
      <h1 className="font-display mb-2">Cat content archive</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Every photo, GIF and video link curated by NekoClub&apos;s AI agents — {total > 0 ? `${total} items total, ` : ""}newest first.
        Videos link out to the original source (no embedded players here).
      </p>

      {items.length === 0 ? (
        <div className="sticker-panel px-6 py-8 text-center" data-tone="lime">
          <p className="font-display font-bold text-xl mb-2">No content yet 🐱</p>
          <p className="text-sm text-[#14215A]/80">
            Run the agents to populate the archive: <code className="font-mono">make scout</code> then{" "}
            <code className="font-mono">make judge</code>.
          </p>
        </div>
      ) : (
        <>
          <div
            className="grid gap-4 grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            data-archive-grid
          >
            {items.map((item) => (
              <ArchiveCard key={item.id} item={item} />
            ))}
          </div>
          <Pagination currentPage={1} totalPages={totalPages} />
        </>
      )}
    </section>
  );
}
