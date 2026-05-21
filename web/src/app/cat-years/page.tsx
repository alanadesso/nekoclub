import type { Metadata } from "next";
import CatAgeCalculator from "@/components/CatAgeCalculator";
import { getCatImages } from "@/lib/catImages";

export const metadata: Metadata = {
  title: "Cat Age Calculator — cat years to human years",
  description:
    "Convert your cat's age into human years and see its life stage, from playful kitten to grand old geriatric cat.",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How old is my cat in human years?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A cat's first year is roughly 15 human years and the second adds about 9 more, reaching 24 by age two. After that, each cat year is worth about 4 human years — so a 5-year-old cat is around 36 in human terms.",
      },
    },
  ],
};

export default async function CatYearsPage() {
  const [photo] = await getCatImages(1);
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">Cat Age Calculator 🎂</h1>
      <p className="opacity-60 mb-6 text-sm">
        Enter your cat&apos;s age to see it in human years — and what life stage they&apos;re in.
      </p>
      <CatAgeCalculator photo={photo} />
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
