import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import ShareButton from "@/components/ShareButton";
import Reveal from "@/components/fx/Reveal";
import { getCatImages } from "@/lib/catImages";
import { getArticles } from "@/lib/db";
import Comments from "@/components/Comments";

export const metadata: Metadata = {
  title: "Japan Corner",
  description: "Japanese cat stories, recreated as original English write-ups that credit and link the source.",
  openGraph: {
    title: "Japan Corner 🇯🇵",
    description:
      "Japan's best cat stories, retold in English — station-master cats, shrine cats and the internet's favourite nekos, sources always linked.",
    type: "website",
  },
};

export default async function JapanPage() {
  const articles = getArticles();
  // Decorative photos, one per article (fail-soft: [] ⇒ cards render text-only).
  const photos = articles.length ? await getCatImages(articles.length) : [];
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Japan Corner</p>
      <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
        <h1 className="font-display">Recreated Japanese cat posts 🇯🇵</h1>
        <ShareButton menu title="NekoClub Japan Corner" text="Japan's best cat stories, retold in English 🇯🇵🐾" url="/japan" />
      </div>
      <p className="text-sm text-foreground/70 mb-6">
        Japanese cat posts, recreated as original English write-ups — always crediting the source.
      </p>
      {articles.length === 0 ? (
        <p className="text-foreground/65">
          No articles yet. Run the agent: <code>japan</code>.
        </p>
      ) : (
        <Reveal variant="rise">
          {/* mt-3 + roomier gap give the taped cards headroom for their washi strips. */}
          <div className="flex flex-col gap-8 mt-3">
            {articles.map((a, i) => (
              <ArticleCard key={a.id} article={a} photo={photos[i]} />
            ))}
          </div>
        </Reveal>
      )}
      {/* Per-page comments — dormant (renders null) until Clerk + Upstash are configured. */}
      <Comments pageKey="japan" />
    </section>
  );
}
