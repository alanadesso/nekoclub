import type { Metadata } from "next";
import NewsCard from "@/components/NewsCard";
import ShareButton from "@/components/ShareButton";
import Reveal from "@/components/fx/Reveal";
import { getCatImages } from "@/lib/catImages";
import { getNews } from "@/lib/db";

export const metadata: Metadata = {
  title: "Cat News",
  description: "Wholesome cat news from around the world, summarised by AI — always linking the source.",
  openGraph: {
    title: "Worldwide cat news 📰",
    description:
      "Only the wholesome stuff: mayor cats, rescued stowaways and record-breaking chonks from around the world, freshly summarised.",
    type: "website",
  },
};

export default async function NewsPage() {
  const news = getNews();
  // Decorative photos, one per item (fail-soft: [] ⇒ cards render text-only).
  const photos = news.length ? await getCatImages(news.length) : [];
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">News Desk</p>
      <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
        <h1 className="font-display">Worldwide cat news 📰</h1>
        <ShareButton menu title="NekoClub Cat News" text="Wholesome cat news from around the world 📰🐾" url="/news" />
      </div>
      <p className="text-sm text-foreground/70 mb-6">
        Wholesome cat news from around the world, summarised by AI — always linking the source.
      </p>
      {news.length === 0 ? (
        <p className="text-foreground/65">
          No news yet. Run the agent: <code>make news</code>.
        </p>
      ) : (
        <Reveal variant="rise">
          {/* mt-3 + roomier gap give the taped cards headroom for their washi strips. */}
          <div className="grid gap-7 sm:grid-cols-2 mt-3">
            {news.map((item, i) => (
              <NewsCard key={item.id} item={item} photo={photos[i]} />
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}
