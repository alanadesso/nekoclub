import type { Metadata } from "next";
import BreedPicker from "@/components/BreedPicker";

export const metadata: Metadata = {
  title: "Cat Breed Picker — find your ideal cat",
  description:
    "Answer three quick questions and get your best-matched cat breeds, from Ragdoll to Bengal, with recommended starter gear.",
};

export default function BreedsPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Breed Picker</p>
      <h1 className="font-display text-3xl font-bold mb-2">Find your ideal cat 🐾</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Tell us what you&apos;re after and we&apos;ll match you to cat breeds that fit.
      </p>
      <BreedPicker />
    </section>
  );
}
