import type { Metadata } from "next";
import BodyLanguageGuide from "@/components/BodyLanguageGuide";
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
      <h1 className="text-2xl font-bold mb-1">Body Language Decoder 🐱</h1>
      <p className="opacity-60 mb-6 text-sm">
        Tails, ears, eyes, posture, and sounds — here&apos;s what your cat is really saying.
      </p>
      <BodyLanguageGuide photos={photos} />
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(articleLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
