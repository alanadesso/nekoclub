import Script from "next/script";
import type { Metadata } from "next";
import ContentCard from "@/components/ContentCard";
import { getScoredFeed } from "@/lib/supabase";

// Server Component: read curated video items server-side, highest virality first.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cat Videos",
  description:
    "AI-curated cat videos — embedded YouTube and TikTok clips, scored for virality. Wholesome, family-friendly cat content.",
};

export default async function Videos() {
  const feed = await getScoredFeed("video");
  return (
    <>
      {/* Hydrate TikTok + Instagram <blockquote> embeds into players (YouTube uses iframes, no script needed). */}
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Video Feed</p>
        <h1 className="font-display text-3xl font-bold mb-2">Cat Videos</h1>
        <p className="text-sm text-foreground/70 mb-6">
          Embedded YouTube, TikTok &amp; Instagram cat clips, scored by AI for virality.
          Prefer stills? See the <a href="/" className="font-semibold text-primary hover:underline">Photo Feed</a>.
        </p>
        {feed.length === 0 ? (
          <p className="text-foreground/65">
            No scored videos yet. Run the agents: <code>make scout</code> then <code>make judge</code>.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {feed.map((row) => (
              <ContentCard key={row.item_id} row={row} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
