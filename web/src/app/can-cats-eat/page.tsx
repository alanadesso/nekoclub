import type { Metadata } from "next";
import FoodChecker from "@/components/FoodChecker";
import RelatedGear from "@/components/RelatedGear";
import { FOODS } from "@/lib/foods";

export const metadata: Metadata = {
  title: "Can Cats Eat This? — cat food safety checker",
  description:
    "Quickly check whether common foods are safe, risky, or toxic for cats — from chocolate and onion to chicken and pumpkin.",
  openGraph: {
    title: "Can cats eat this? 🍽️",
    description:
      "Chocolate? Tuna? Cheese? Search 30+ everyday foods and instantly see if they're safe, risky or toxic for cats — plus an AI lookup for everything else.",
    type: "website",
  },
};

const byName = (name: string) => FOODS.find((f) => f.name === name);

// FAQPage built from real entries in lib/foods.ts (original wording — the
// answer is the entry's own note + safety verdict, nothing fabricated).
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: (["Chocolate", "Tuna", "Milk", "Cheese", "Grapes", "Banana", "Cooked chicken", "Catnip"] as const)
    .map(byName)
    .filter((f): f is NonNullable<typeof f> => Boolean(f))
    .map((f) => ({
      "@type": "Question",
      name: `Can cats eat ${f.name.toLowerCase()}?`,
      acceptedAnswer: { "@type": "Answer", text: `${f.note} (${f.safety})` },
    })),
};

export default function CanCatsEatPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Food Safety</p>
      <h1 className="font-display mb-2">Can cats eat this? 🍽️</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Search a food to see whether it&apos;s safe, worth caution, or toxic for cats.
      </p>
      <FoodChecker />
      <RelatedGear
        heading="Related gear: feeding"
        intro="Fountains, smart feeders and treats that make mealtimes calmer (and sneakier cats less successful)."
        ids={["drinkwell-platinum", "surefeed-microchip", "petlibro-feeder", "churu"]}
      />
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
