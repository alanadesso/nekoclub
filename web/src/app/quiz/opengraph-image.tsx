import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "NekoClub Cat Quiz";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "Quiz time",
      title: "The Cat Quiz",
      sub: "Trivia + “which cat are you?” — randomised every play",
      emoji: "🧠",
    }),
    size,
  );
}
