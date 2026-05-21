import ContentCard from "@/components/ContentCard";
import Hero from "@/components/Hero";
import AffiliateCard, { type AffiliateProduct } from "@/components/AffiliateCard";
import { getSupabase, type ScoredItem } from "@/lib/supabase";

// Server Component: read curated items server-side, highest virality first.
export const dynamic = "force-dynamic";

const RECOMMENDS: AffiliateProduct[] = [
  { title: "Self-Cleaning Litter Box", blurb: "Less scooping, happier weekends.", priceHint: "$$$" },
  { title: "Wand Teaser Toy", blurb: "Triggers the hunt — endless zoomies.", priceHint: "$" },
  { title: "Window Perch Hammock", blurb: "Front-row seat for bird TV.", priceHint: "$$" },
];

async function getFeed(): Promise<ScoredItem[]> {
  const { data, error } = await getSupabase()
    .from("item_scores")
    .select("*, items!inner(*)")
    .eq("safe", true)
    .eq("family_friendly", true)
    .order("viral_potential", { ascending: false });
  if (error) throw error;
  return (data ?? []) as unknown as ScoredItem[];
}

export default async function Home() {
  const feed = await getFeed();
  return (
    <>
      <Hero />
      <section>
        <h2 className="text-2xl font-bold mb-1">Living Feed</h2>
        <p className="opacity-60 mb-6 text-sm">
          Cat content fetched and scored by AI agents, ordered by virality.
        </p>
        {feed.length === 0 ? (
          <p className="opacity-60">
            No scored items yet. Run the agents: <code>make scout</code> then <code>make judge</code>.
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
