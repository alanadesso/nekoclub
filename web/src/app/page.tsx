import type { Metadata } from "next";
import Script from "next/script";
import ContentCard from "@/components/ContentCard";
import Hero from "@/components/Hero";
import AffiliateCard from "@/components/AffiliateCard";
import KineticDivider from "@/components/KineticDivider";
import Reveal from "@/components/fx/Reveal";
import StickerModeToggle from "@/components/StickerModeToggle";
import { getScoredFeed, type ScoredItem } from "@/lib/db";
import { productsByIds } from "@/lib/products";

// Server Component: read curated photos + GIFs from the committed SQLite db at
// build time, merge by virality, and lay them out as a kinetic masonry wall.

export const metadata: Metadata = {
  title: "NekoClub 🐱 — the home for cat people",
  description:
    "A wall of AI-scored cat photos and GIFs, sorted by pure viral energy — plus cat news, games, tools, and the gear shelf.",
  openGraph: {
    title: "NekoClub 🐱 — the home for cat people",
    description:
      "A wall of cat photos and GIFs, scored for viral energy by AI agents. Come for the chonk, stay for the daily word game.",
    type: "website",
  },
};

// Six varied staff picks (one per big category) for the home strip.
const RECOMMENDS = productsByIds([
  "litter-robot-4",
  "da-bird",
  "drinkwell-platinum",
  "feandrea-tree",
  "churu",
  "tractive-gps",
]);

/** CSS-columns masonry band — cards keep their natural aspect ratio. */
function WallBand({ rows, eagerCount = 0 }: { rows: ScoredItem[]; eagerCount?: number }) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
      {rows.map((row, i) => (
        <div key={row.item_id} className="break-inside-avoid mb-5">
          <ContentCard row={row} eager={i < eagerCount} />
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  // Photos + GIFs share the wall, highest viral_potential first.
  const merged = [...getScoredFeed("image"), ...getScoredFeed("gif")].sort(
    (a, b) => (b.viral_potential ?? 0) - (a.viral_potential ?? 0),
  );
  // The wall only takes rows with a real image/gif to show: direct media, or
  // embed rows that carry a thumbnail. Thumbnail-less embeds (Pinterest
  // anchors) go to a small "from around the web" strip below.
  const wall = merged.filter((r) => !r.items.embed_html || r.items.thumbnail);
  const webStrip = merged.filter((r) => r.items.embed_html && !r.items.thumbnail);

  const bandOne = wall.slice(0, 12);
  const bandTwo = wall.slice(12, 24);
  const bandThree = wall.slice(24);

  // Serializable props for the lazy physics sticker board (client island).
  const stickers = wall.slice(0, 18).map((r) => ({
    id: r.item_id,
    src: r.items.thumbnail ?? r.items.url,
    title: r.ai_title ?? r.items.title,
  }));

  return (
    <>
      {/* Hydrates Pinterest "embedPin" anchors in the web strip. */}
      {webStrip.length > 0 && (
        <Script src="//assets.pinterest.com/js/pinit.js" strategy="lazyOnload" />
      )}
      <Hero />
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">
          Photo Wall
        </p>
        <div className="flex items-center gap-3 flex-wrap mb-2">
          <h2 className="font-display">The cat wall</h2>
          <StickerModeToggle items={stickers} />
        </div>
        <p className="text-sm text-foreground/70 mb-6">
          Photos &amp; GIFs fetched and scored by AI agents, stuck up highest-virality first.
          Looking for clips? Try the{" "}
          <a href="/videos" className="font-semibold text-primary hover:underline">
            Videos
          </a>{" "}
          tab.
        </p>
        {wall.length === 0 && webStrip.length === 0 ? (
          <p className="text-foreground/65">
            No scored photos yet. Run the agents: <code>make scout</code> then{" "}
            <code>make judge</code>.
          </p>
        ) : (
          <>
            {/* First band is above the fold — no reveal, eager-load the top photos. */}
            <WallBand rows={bandOne} eagerCount={6} />
            {bandTwo.length > 0 && (
              <>
                <KineticDivider word="MEOW" tone="lime" />
                <Reveal variant="rise">
                  <WallBand rows={bandTwo} />
                </Reveal>
              </>
            )}
            {bandThree.length > 0 && (
              <>
                <KineticDivider word="CHONK" tone="magenta" />
                <Reveal variant="rise">
                  <WallBand rows={bandThree} />
                </Reveal>
              </>
            )}
          </>
        )}
      </section>

      {webStrip.length > 0 && (
        <section className="mt-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">
            From around the web
          </p>
          <h2 className="font-display text-2xl font-bold mb-4">Pinned elsewhere</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {webStrip.map((row) => (
              <ContentCard key={row.item_id} row={row} />
            ))}
          </div>
        </section>
      )}

      <KineticDivider word="ZOOMIES" tone="navy" />

      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">
          Games &amp; tools
        </p>
        <h2 className="font-display text-2xl font-bold mb-1">Browse the rest of NekoClub</h2>
        <p className="text-sm text-foreground/70 mb-4">
          Word games, breed picks, food checkers, cat-brand showcase — quick links to the rest of the site.
        </p>
        <Reveal variant="pop">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/catdle", emoji: "🟩", title: "Catdle", desc: "Daily 5-letter cat-themed Wordle." },
              { href: "/quiz", emoji: "❓", title: "Cat Quiz", desc: "Trivia + which-cat-are-you, randomised." },
              { href: "/brands", emoji: "🏷️", title: "Cat Brands", desc: "32 cat-themed brands across 8 categories." },
              { href: "/tools", emoji: "🧰", title: "Tools hub", desc: "Food cost, kitten growth, first aid + more." },
              { href: "/culture", emoji: "🎭", title: "Culture", desc: "Idioms, science, art, music, big cats." },
              { href: "/breeds", emoji: "🐈", title: "Breed picker", desc: "Match a breed to your lifestyle." },
            ].map((c) => (
              <a
                key={c.href}
                href={c.href}
                className="sticker-card group bg-surface px-4 py-3 hover:bg-secondary/20"
              >
                <div className="flex items-baseline gap-2">
                  <span aria-hidden className="text-lg">{c.emoji}</span>
                  <span className="font-display font-bold text-foreground group-hover:text-primary">
                    {c.title}
                  </span>
                </div>
                <p className="text-xs text-foreground/70 mt-1">{c.desc}</p>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      <KineticDivider word="🛍 STAFF PICKS" tone="lime" />

      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">
          Affiliate picks
        </p>
        <h2 className="font-display text-2xl font-bold">Cat-parent picks</h2>
        <p className="text-sm text-foreground/70 mb-4">
          Real, well-reviewed cat gear. Affiliate links — we may earn a commission (
          <a href="/disclosure" className="font-semibold text-primary hover:underline">
            disclosure
          </a>
          ). Want the lot? Browse the full{" "}
          <a href="/gear" className="font-semibold text-primary hover:underline">
            gear shelf →
          </a>
        </p>
        <Reveal variant="rise">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RECOMMENDS.map((p) => (
              <AffiliateCard key={p.id} product={p} />
            ))}
          </div>
        </Reveal>
      </section>

      <div className="mt-10 pt-6 border-t-2 border-border-soft text-center">
        <p className="text-sm text-foreground/60 mb-2">
          Looking for older content?
        </p>
        <a
          href="/archive"
          className="font-mono text-xs uppercase tracking-[0.18em] text-primary hover:underline font-semibold"
        >
          Full archive →
        </a>
      </div>
    </>
  );
}
