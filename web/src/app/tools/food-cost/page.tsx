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
        <h1 className="text-2xl font-bold mb-1">Food & Litter Cost Calculator 💸</h1>
        <p className="opacity-60 text-sm">
          A quick estimate of what feeding and changing the litter actually
          costs each year.
        </p>
      </header>
      <FoodCostCalculator />
    </section>
  );
}
