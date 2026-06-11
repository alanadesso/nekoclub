import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Catdle — the daily cat word game";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "Daily word game",
      title: "Catdle",
      sub: "Guess the cat word in six tries — a new puzzle every day",
      emoji: "🟩",
    }),
    size,
  );
}
