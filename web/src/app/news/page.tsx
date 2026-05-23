import type { Metadata } from "next";
import NewsCard from "@/components/NewsCard";
import { getCatImages } from "@/lib/catImages";
import { getSupabase, type News } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Cat News",
  description: "Wholesome cat news from around the world, summarised by AI — always linking the source.",
};

export const dynamic = "force-dynamic";

async function getNews(): Promise<News[]> {
  const { data, error } = await getSupabase()
    .from("news")
    .select("*")
    .order("published_at", { ascending: false, nullsFirst: false });
  if (error) throw error;
  return (data ?? []) as News[];
}

export default async function NewsPage() {
  const news = await getNews();
  // Decorative photos, one per item (fail-soft: [] ⇒ cards render text-only).
  const photos = news.length ? await getCatImages(news.length) : [];
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">News Desk</p>
      <h1 className="font-display text-3xl font-bold mb-2">Worldwide cat news 📰</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Wholesome cat news from around the world, summarised by AI — always linking the source.
      </p>
      {news.length === 0 ? (
        <p className="text-foreground/65">
          No news yet. Run the agent: <code>make news</code>.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {news.map((item, i) => (
            <NewsCard key={item.id} item={item} photo={photos[i]} />
          ))}
        </div>
      )}
    </section>
  );
}
