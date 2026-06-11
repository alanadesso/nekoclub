import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "The NekoClub Gear Shelf";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "The gear shelf",
      title: "Cat gear we'd actually buy",
      sub: "Staff-picked toys, trees, fountains & gadgets — honest price bands",
      emoji: "🛍️",
    }),
    size,
  );
}
