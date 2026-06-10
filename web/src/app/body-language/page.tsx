import type { Metadata } from "next";
import BodyLanguageGuide from "@/components/BodyLanguageGuide";
import RelatedGear from "@/components/RelatedGear";
import { getCatImages } from "@/lib/catImages";
import { SIGNAL_GROUPS } from "@/lib/bodyLanguage";

export const metadata: Metadata = {
  title: "Cat Body Language Decoder — what your cat is telling you",
  description:
    "Decode your cat's tail, ears, eyes, posture, and sounds with this quick guide to feline body language.",
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Cat Body Language Decoder",
  description:
    "A quick guide to reading a cat's tail, ears, eyes, posture, and sounds.",
};

export default async function BodyLanguagePage() {
  const photos = await getCatImages(SIGNAL_GROUPS.length);
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Body Language</p>
      <h1 className="font-display mb-2">What your cat is telling you 🐱</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Tails, ears, eyes, posture, and sounds — here&apos;s what your cat is really saying.
      </p>
      <BodyLanguageGuide photos={photos} />
      <RelatedGear
        heading="Related gear: enrichment"
        intro="A bored cat speaks in knocked-over glasses. These keep the conversation positive."
        ids={["da-bird", "cat-dancer", "yeowww-banana", "kh-window-bed"]}
      />
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(articleLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
