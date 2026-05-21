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
      <h1 className="text-2xl font-bold mb-1">Breed Picker 🐾</h1>
      <p className="opacity-60 mb-6 text-sm">
        Tell us what you&apos;re after and we&apos;ll match you to cat breeds that fit.
      </p>
      <BreedPicker />
    </section>
  );
}
