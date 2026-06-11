import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllItems, countItems, type Item } from "@/lib/db";

const PAGE_SIZE = 48;

export function generateStaticParams() {
  const total = countItems();
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  // Generate params for pages 2..N (page 1 lives at /archive, not /archive/page/1)
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    n: String(i + 2),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ n: string }>;
}): Promise<Metadata> {
  const { n } = await params;
  const page = parseInt(n, 10);
  return {
    title: `Content Archive — page ${page} | NekoClub`,
    description: `NekoClub cat content archive, page ${page}. AI-curated photos, GIFs and video links.`,
    robots: { index: false },
  };
}

// Reuse ArchiveCard from the parent route (inline here to avoid shared-component
// coupling between route segments).
function ArchiveCard({ item }: { item: Item }) {
  const thumb = item.thumbnail ?? (item.media_type !== "video" ? item.url : null);
  const isVideo = item.media_type === "video";

  return (
    <article
      className="sticker-card bg-surface overflow-hidden flex flex-col"
      data-testid="archive-card"
    >
      <div className="relative aspect-[4/3] bg-surface-2 border-b-2 border-border overflow-hidden">
        {thumb ? (
          <Image
            src={thumb}
            alt={item.title}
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
        <p className="text-sm font-medium leading-snug line-clamp-2">{item.title}</p>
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
  return (
    <nav className="mt-12 flex items-center justify-center gap-3" aria-label="Archive pagination">
      <Link
        href={currentPage === 2 ? "/archive" : `/archive/page/${currentPage - 1}`}
        className="sticker-chip bg-surface hover:bg-secondary hover:text-[#14215A] hover:border-[#14215A] transition-colors"
      >
        ← Prev
      </Link>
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

export default async function ArchivePageN({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = await params;
  const page = parseInt(n, 10);

  if (isNaN(page) || page < 2) notFound();

  const total = countItems();
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (page > totalPages) notFound();

  const items = getAllItems((page - 1) * PAGE_SIZE, PAGE_SIZE);

  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Full archive · page {page}
      </p>
      <h1 className="font-display mb-2">Cat content archive</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Page {page} of {totalPages} — {total} items total.
        Videos link out to the original source (no embedded players).
      </p>

      <div
        className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
        data-archive-grid
      >
        {items.map((item) => (
          <ArchiveCard key={item.id} item={item} />
        ))}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} />
    </section>
  );
}
