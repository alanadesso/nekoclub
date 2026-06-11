import type { Metadata } from "next";
import BreedPicker from "@/components/BreedPicker";
import { BREEDS } from "@/lib/breeds";

export const metadata: Metadata = {
  title: "Cat Breed Picker — find your ideal cat",
  description:
    "Answer three quick questions and get your best-matched cat breeds, from Ragdoll to Bengal, with recommended starter gear.",
  openGraph: {
    title: "Which cat breed fits your life? 🐾",
    description:
      "Three quick questions, honest matches — from couch-loving Ragdolls to parkour Bengals. Find the breed your home is ready for.",
    type: "website",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// ItemList of the breeds in the picker (names from our own curated data —
// no fabricated ratings or stats).
const breedListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cat breeds in the NekoClub breed picker",
  url: `${SITE_URL}/breeds`,
  numberOfItems: BREEDS.length,
  itemListElement: BREEDS.map((b, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: b.name,
  })),
};

export default function BreedsPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Breed Picker</p>
      <h1 className="font-display mb-2">Find your ideal cat 🐾</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Tell us what you&apos;re after and we&apos;ll match you to cat breeds that fit.
      </p>
      <BreedPicker />
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(breedListLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
