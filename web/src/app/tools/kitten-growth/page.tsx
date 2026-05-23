import type { Metadata } from "next";
import KittenGrowthCalculator from "@/components/KittenGrowthCalculator";

export const metadata: Metadata = {
  title: "Kitten Growth Tracker — weight by age + daily kcal",
  description:
    "How heavy should a kitten be at 8, 12, 16 weeks? Track your kitten's growth week by week and get a daily feeding-by-weight estimate.",
};

export default function KittenGrowthPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold mb-1">Kitten Growth Tracker 🍼</h1>
        <p className="opacity-60 text-sm">
          Check expected weight by age and a daily feeding guideline.
        </p>
      </header>
      <KittenGrowthCalculator />
    </section>
  );
}
