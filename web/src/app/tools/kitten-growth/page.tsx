import type { Metadata } from "next";
import KittenGrowthCalculator from "@/components/KittenGrowthCalculator";
import RelatedGear from "@/components/RelatedGear";

export const metadata: Metadata = {
  title: "Kitten Growth Tracker — weight by age + daily kcal",
  description:
    "How heavy should a kitten be at 8, 12, 16 weeks? Track your kitten's growth week by week and get a daily feeding-by-weight estimate.",
};

export default function KittenGrowthPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Growth Tracker</p>
        <h1 className="font-display mb-2">Kitten weight by age 🍼</h1>
        <p className="text-sm text-foreground/70">
          Check expected weight by age and a daily feeding guideline.
        </p>
      </header>
      <KittenGrowthCalculator />
      <RelatedGear
        heading="Related gear: kitten starter kit"
        intro="First-weeks basics: something to climb, something to chase, litter fussy kittens accept, and fresh water on tap."
        ids={["feandrea-tree", "da-bird", "drelseys-ultra", "drinkwell-platinum"]}
      />
    </section>
  );
}
