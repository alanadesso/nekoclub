import ContentCard from "@/components/ContentCard";
import { getSupabase, type ScoredItem } from "@/lib/supabase";

// Server Component: read curated items server-side, highest virality first.
export const dynamic = "force-dynamic";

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
    <section>
      <h1 className="text-2xl font-bold mb-1">Living Feed</h1>
      <p className="opacity-60 mb-6 text-sm">
        Cat content fetched and scored by AI agents, ordered by virality.
      </p>
      {feed.length === 0 ? (
        <p className="opacity-60">
          No scored items yet. Run the agents: <code>scout</code> then <code>judge</code>.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {feed.map((row) => (
            <ContentCard key={row.item_id} row={row} />
          ))}
        </div>
      )}
    </section>
  );
}
