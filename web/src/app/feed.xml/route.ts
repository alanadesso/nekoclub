import { getNews } from "@/lib/db";
import { NextResponse } from "next/server";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nekoclub.vercel.app";

function escXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(dateStr: string | null): string {
  if (!dateStr) return new Date().toUTCString();
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

function stripMarkdown(md: string): string {
  return md
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1")
    .replace(/^#+\s+/gm, "")
    .trim();
}

export async function GET(): Promise<NextResponse> {
  const news = getNews().slice(0, 50);

  const items = news
    .map((n) => {
      const title = escXml(n.headline);
      const link = escXml(n.source_url);
      const description = escXml(stripMarkdown(n.summary_md));
      const pubDate = toRfc822(n.published_at);
      const guid = escXml(n.external_id);
      const sourceName = n.source_name ? escXml(n.source_name) : "";
      return `    <item>
      <title>${title}</title>
      <link>${link}</link>
      <description>${description}</description>
      <pubDate>${pubDate}</pubDate>
      <guid isPermaLink="false">${guid}</guid>${sourceName ? `\n      <source url="${link}">${sourceName}</source>` : ""}
    </item>`;
    })
    .join("\n");

  const now = new Date().toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>NekoClub Cat News</title>
    <link>${SITE_URL}/news</link>
    <description>Curated worldwide cat news — original summaries, wholesome stories only.</description>
    <language>en</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
