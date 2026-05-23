import type { Metadata } from "next";
import NameGenerator from "@/components/NameGenerator";
import { getCatImages } from "@/lib/catImages";

export const metadata: Metadata = {
  title: "Cat Name Generator — themes, meanings, random spinner",
  description:
    "Find the perfect name for your cat — browse 170+ names by theme (Japanese, mythology, food, puns, pop culture, by colour), gender and meaning, or spin the random name picker.",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the most popular cat names?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Year after year, names like Luna, Bella, Oliver, Leo, Charlie, Milo, Simba, Loki, Nala, and Smokey top the charts. Food names (Mochi, Pumpkin, Biscuit) and tiny cute names (Pip, Bean) have been climbing fast.",
      },
    },
    {
      "@type": "Question",
      name: "How do I choose a cat name?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Short two-syllable names with a hard consonant or an 'ee' sound (Lily, Coco, Mimi) tend to grab a cat's attention. Watch the kitten for a day or two before deciding — their personality usually picks the name for you.",
      },
    },
  ],
};

export default async function NamesPage() {
  const [photo] = await getCatImages(1);
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat Name Generator 🧧
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">170+ original cat names</h1>
        <p className="text-foreground/70 text-sm">
          Browse by theme, gender and colour — or spin the wheel.
        </p>
      </header>

      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo}
          alt="A cat that hasn't been named yet"
          className="dither-frame w-full max-h-64 object-cover rounded-md"
        />
      )}

      <NameGenerator />

      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
