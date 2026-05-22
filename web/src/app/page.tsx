import Script from "next/script";
import ContentCard from "@/components/ContentCard";
import Hero from "@/components/Hero";
import AffiliateCard, { type AffiliateProduct } from "@/components/AffiliateCard";
import { getScoredFeed } from "@/lib/supabase";

// Server Component: read curated photo items server-side, highest virality first.
export const dynamic = "force-dynamic";

const RECOMMENDS: AffiliateProduct[] = [
  { title: "Self-Cleaning Litter Box", blurb: "Less scooping, happier weekends.", priceHint: "$$$" },
  { title: "Wand Teaser Toy", blurb: "Triggers the hunt — endless zoomies.", priceHint: "$" },
  { title: "Window Perch Hammock", blurb: "Front-row seat for bird TV.", priceHint: "$$" },
];

export default async function Home() {
  const feed = await getScoredFeed("image");
  return (
    <>
      {/* Hydrates any Pinterest "embedPin" anchors in the feed (cat Pins are images). */}
      <Script src="//assets.pinterest.com/js/pinit.js" strategy="lazyOnload" />
      <Hero />
      <section>
        <h2 className="text-2xl font-bold mb-1">Photo Feed</h2>
        <p className="opacity-60 mb-6 text-sm">
          Cat photos fetched and scored by AI agents, ordered by virality.
          Looking for clips? Try the <a href="/videos" className="text-accent hover:underline">Videos</a> tab.
        </p>
        {feed.length === 0 ? (
          <p className="opacity-60">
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

      <section className="mt-12">
        <h2 className="text-xl font-bold">Cat-parent picks</h2>
        <p className="opacity-60 mb-4 text-sm">
          Gear our AI curators would paw at. Sample affiliate links — we may earn a commission.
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
