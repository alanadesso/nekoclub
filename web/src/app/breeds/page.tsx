import type { Metadata } from "next";
import BreedPicker from "@/components/BreedPicker";
import { BREEDS } from "@/lib/breeds";

export const metadata: Metadata = {
  title: "Cat Breed Encyclopedia — 70+ breeds A–Z | NekoClub",
  description:
    "Explore 70+ recognized cat breeds from Abyssinian to Turkish Van. Use the breed picker quiz to find your perfect match, or browse the A–Z photo encyclopedia with trait guides.",
  openGraph: {
    title: "Cat Breed Encyclopedia — which breed fits your life? 🐾",
    description:
      "70+ breeds with photos, traits, and detailed profiles. Answer three questions for your perfect match, or browse the full A–Z encyclopedia.",
    type: "website",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// ItemList of all breeds in the encyclopedia.
const breedListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cat breed encyclopedia — NekoClub",
  url: `${SITE_URL}/breeds`,
  numberOfItems: BREEDS.length,
  itemListElement: BREEDS.map((b, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: b.name,
    url: `${SITE_URL}/breeds/${b.slug}`,
  })),
};

export default function BreedsPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Breed Encyclopedia</p>
      <h1 className="font-display mb-2">Find your ideal cat 🐾</h1>
      <p className="text-sm text-foreground/70 mb-6">
        {BREEDS.length} recognized breeds with photos and full profiles. Answer three quick questions to rank them to
        your lifestyle, or scroll to browse A–Z.
      </p>
      <BreedPicker />
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(breedListLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
