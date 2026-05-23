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
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat Pregnancy Timeline 🤰
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">63 days, eight stages</h1>
        <p className="text-foreground/70 text-sm">
          Cat pregnancy lasts about 63-67 days. Pick a conception date and walk
          the eight stages of feline gestation.
        </p>
      </header>

      <PregnancyCalculator />

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Preparing for kittens</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {PREP_TIPS.map((tip) => (
            <li
              key={tip.title}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
            >
              <span className="font-display text-lg font-semibold">{tip.title}</span>
              <p className="text-sm text-foreground/75">{tip.body}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="font-mono text-xs text-foreground/55">
        Always work with a vet during cat pregnancy. Confirm with an ultrasound
        from day 25 and a vet visit close to delivery.
      </p>
    </section>
  );
}
