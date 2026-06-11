import { ImageResponse } from "next/og";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "NekoClub Japan Corner";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
  return new ImageResponse(
    renderOgCard({
      kicker: "Japan corner",
      title: "Japan's best cat stories",
      sub: "Station-master cats & shrine nekos, retold in English",
      emoji: "🇯🇵",
    }),
    size,
  );
}
