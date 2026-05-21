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
        <h1 className="text-2xl font-bold mb-1">Cat Videos</h1>
        <p className="opacity-60 mb-6 text-sm">
          Embedded YouTube, TikTok &amp; Instagram cat clips, scored by AI for virality.
          Prefer stills? See the <a href="/" className="text-accent hover:underline">Photo Feed</a>.
        </p>
        {feed.length === 0 ? (
          <p className="opacity-60">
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
