import { ImageResponse } from "next/og";
import { BREEDS } from "@/lib/breeds";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "The NekoClub breed encyclopedia";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "Breed encyclopedia",
      title: "Every cat breed, profiled",
      sub: `${BREEDS.length} breeds — temperament, traits & photos`,
      emoji: "🐈",
    }),
    size,
  );
}
