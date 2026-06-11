import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "NekoClub News Desk";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "News desk",
      title: "Worldwide cat news",
      sub: "Only the wholesome stuff, freshly summarised — sources always linked",
      emoji: "📰",
    }),
    size,
  );
}
