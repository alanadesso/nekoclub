import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Can cats eat…? — the NekoClub food safety checker";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "Food safety",
      title: "Can cats eat…?",
      sub: "Check any food in seconds — safe, caution or never",
      emoji: "🍣",
    }),
    size,
  );
}
