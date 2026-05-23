import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { getCatImages } from "@/lib/catImages";
import { getSupabase, type Article } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Japan Corner",
  description: "Japanese cat stories, recreated as original English write-ups that credit and link the source.",
};

export const dynamic = "force-dynamic";

async function getArticles(): Promise<Article[]> {
  const { data, error } = await getSupabase()
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Article[];
}

export default async function JapanPage() {
  const articles = await getArticles();
  // Decorative photos, one per article (fail-soft: [] ⇒ cards render text-only).
  const photos = articles.length ? await getCatImages(articles.length) : [];
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Japan Corner</p>
      <h1 className="font-display text-3xl font-bold mb-2">Recreated Japanese cat posts 🇯🇵</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Japanese cat posts, recreated as original English write-ups — always crediting the source.
      </p>
      {articles.length === 0 ? (
        <p className="text-foreground/65">
          No articles yet. Run the agent: <code>japan</code>.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {articles.map((a, i) => (
            <ArticleCard key={a.id} article={a} photo={photos[i]} />
          ))}
        </div>
      )}
    </section>
  );
}
