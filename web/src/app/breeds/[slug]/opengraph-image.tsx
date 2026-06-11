import { ImageResponse } from "next/og";
import { BREEDS } from "@/lib/breeds";
import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "NekoClub breed profile";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Same static params as the page — one card per breed, rendered at build time.
export function generateStaticParams() {
  return BREEDS.map((b) => ({ slug: b.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const breed = BREEDS.find((b) => b.slug === slug);

  return new ImageResponse(
    renderOgCard({
      kicker: "Breed profile",
      title: breed?.name ?? "Cat breeds",
      sub: breed
        ? `${breed.origin} · ${breed.temperament.slice(0, 3).join(" · ")}`
        : "The NekoClub breed encyclopedia",
      emoji: breed?.emoji ?? "🐈",
    }),
    size,
  );
}
