import type { Metadata } from "next";
import PregnancyCalculator from "@/components/PregnancyCalculator";
import { PREP_TIPS } from "@/lib/pregnancy";

export const metadata: Metadata = {
  title: "Cat Pregnancy Timeline — gestation calculator + prep",
  description:
    "How long is cat pregnancy? Track the 63-67 day feline gestation stage by stage, calculate a due date from the conception date, and prepare a kittening kit.",
};

export default function PregnancyPage() {
  return (
    <section className="flex flex-col gap-8">
      <header>
        <h1 className="text-2xl font-bold mb-1">Cat Pregnancy Timeline 🤰</h1>
        <p className="opacity-60 text-sm">
          Cat pregnancy lasts about 63-67 days. Pick a conception date and walk
          the eight stages of feline gestation.
        </p>
      </header>

      <PregnancyCalculator />

      <div>
        <h2 className="text-xl font-bold mb-4">Preparing for kittens</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {PREP_TIPS.map((tip) => (
            <li
              key={tip.title}
              className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5"
            >
              <span className="font-semibold">{tip.title}</span>
              <p className="text-sm opacity-75">{tip.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs opacity-50">
        Always work with a vet during cat pregnancy. Confirm with an ultrasound
        from day 25 and a vet visit close to delivery.
      </p>
    </section>
  );
}
