import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "NekoClub — the agent-curated cat club";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "The cat club",
      title: "NekoClub",
      sub: "Fresh cat photos, videos, news & games — curated daily by agents",
      emoji: "🐱",
    }),
    size,
  );
}
