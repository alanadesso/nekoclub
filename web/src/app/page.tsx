import Script from "next/script";
import ContentCard from "@/components/ContentCard";
import Hero from "@/components/Hero";
import AffiliateCard from "@/components/AffiliateCard";
import { getScoredFeed } from "@/lib/supabase";
import { CAT_PRODUCTS } from "@/lib/products";

// Server Component: read curated photo items server-side, highest virality first.
export const dynamic = "force-dynamic";

const RECOMMENDS = CAT_PRODUCTS.slice(0, 3);

export default async function Home() {
  const feed = await getScoredFeed("image");
  return (
    <>
      {/* Hydrates any Pinterest "embedPin" anchors in the feed (cat Pins are images). */}
      <Script src="//assets.pinterest.com/js/pinit.js" strategy="lazyOnload" />
      <Hero />
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Photo Feed
        </p>
        <h2 className="font-display text-3xl font-semibold mb-2">AI-curated cat photos</h2>
        <p className="text-sm text-foreground/70 mb-6">
          Cat photos fetched and scored by AI agents, ordered by virality.
          Looking for clips? Try the{" "}
          <a href="/videos" className="font-semibold text-primary hover:underline">
            Videos
          </a>{" "}
          tab.
        </p>
        {feed.length === 0 ? (
          <p className="text-foreground/65">
            No scored photos yet. Run the agents: <code>make scout</code> then <code>make judge</code>.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {feed.map((row) => (
              <ContentCard key={row.item_id} row={row} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-14">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Games &amp; tools
        </p>
        <h2 className="font-display text-2xl font-semibold mb-1">Browse the rest of NekoClub</h2>
        <p className="text-sm text-foreground/70 mb-4">
          Word games, breed picks, food checkers, cat-brand showcase — quick links to the rest of the site.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
              className="dither-frame group rounded-md bg-surface px-4 py-3 hover:bg-primary/5 hover:border-primary transition"
            >
              <div className="flex items-baseline gap-2">
                <span aria-hidden className="text-lg">{c.emoji}</span>
                <span className="font-display font-semibold text-foreground group-hover:text-primary">
                  {c.title}
                </span>
              </div>
              <p className="text-xs text-foreground/70 mt-1">{c.desc}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Affiliate picks
        </p>
        <h2 className="font-display text-2xl font-semibold">Cat-parent picks</h2>
        <p className="text-sm text-foreground/70 mb-4">
          Real, well-reviewed cat gear. Affiliate links — we may earn a commission (disclosure).
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {RECOMMENDS.map((p) => (
            <AffiliateCard key={p.title} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
