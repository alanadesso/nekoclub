import ArticleCard from "@/components/ArticleCard";
import { getSupabase, type Article } from "@/lib/supabase";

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
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">Japan Corner 🇯🇵</h1>
      <p className="opacity-60 mb-6 text-sm">
        Japanese cat posts, recreated as original English write-ups — always crediting the source.
      </p>
      {articles.length === 0 ? (
        <p className="opacity-60">
          No articles yet. Run the agent: <code>japan</code>.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </section>
  );
}
