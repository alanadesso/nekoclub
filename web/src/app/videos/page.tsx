import Script from "next/script";
import type { Metadata } from "next";
import ContentCard from "@/components/ContentCard";
import KineticDivider from "@/components/KineticDivider";
import { getScoredFeed } from "@/lib/db";

// Server Component: read curated video items from the committed SQLite db at
// build time, highest virality first.

export const metadata: Metadata = {
  title: "Cat Videos",
  description:
    "AI-curated cat videos — embedded YouTube and TikTok clips, scored for virality. Wholesome, family-friendly cat content.",
  openGraph: {
    title: "Cat Videos 📺",
    description:
      "YouTube, TikTok and Instagram cat clips, hand-picked by AI agents and ranked by zoomie factor.",
    type: "website",
  },
};

export default async function Videos() {
  const feed = getScoredFeed("video");
  return (
    <>
      {/* Hydrate TikTok + Instagram <blockquote> embeds into players (YouTube uses iframes, no script needed). */}
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">Video Feed</p>
        <h1 className="font-display mb-2">Cat Videos</h1>
        <p className="text-sm text-foreground/70 mb-6">
          Embedded YouTube, TikTok &amp; Instagram cat clips, scored by AI for virality.
          Prefer stills? See the <a href="/" className="font-semibold text-primary hover:underline">Photo Wall</a>.
        </p>
        <KineticDivider word="PLAY" tone="magenta" className="my-6" />
        {feed.length === 0 ? (
          <p className="text-foreground/65">
            No scored videos yet. Run the agents: <code>make scout</code> then <code>make judge</code>.
          </p>
        ) : (
          // Embeds stay in a fixed-aspect grid — iframes must never enter CSS columns.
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
