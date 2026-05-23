import type { Metadata } from "next";
import FoodChecker from "@/components/FoodChecker";
import AffiliateCard from "@/components/AffiliateCard";
import { FOODS } from "@/lib/foods";

export const metadata: Metadata = {
  title: "Can Cats Eat This? — cat food safety checker",
  description:
    "Quickly check whether common foods are safe, risky, or toxic for cats — from chocolate and onion to chicken and pumpkin.",
};

const byName = (name: string) => FOODS.find((f) => f.name === name);

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: (["Chocolate", "Tuna", "Milk"] as const)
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
      <h1 className="font-display text-3xl font-bold mb-2">Can cats eat this? 🍽️</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Search a food to see whether it&apos;s safe, worth caution, or toxic for cats.
      </p>
      <FoodChecker />
      <div className="mt-8 max-w-md">
        <AffiliateCard
          product={{
            title: "Vet-Approved Cat Treats",
            blurb: "Single-ingredient treats and complete foods cats actually love.",
            priceHint: "From $9",
          }}
        />
      </div>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
