import type { Metadata } from "next";
import FoodCostCalculator from "@/components/FoodCostCalculator";

export const metadata: Metadata = {
  title: "How much does a cat cost? — food & litter calculator",
  description:
    "Estimate the annual food and litter cost of owning a cat — dial in diet (dry, wet, mixed, premium), litter type, weight and household size.",
};

export default function FoodCostPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Cost Calculator</p>
        <h1 className="font-display text-3xl font-bold mb-2">Food &amp; litter, per year 💸</h1>
        <p className="text-sm text-foreground/70">
          A quick estimate of what feeding and changing the litter actually
          costs each year.
        </p>
      </header>
      <FoodCostCalculator />
    </section>
  );
}
