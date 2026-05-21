import type { Metadata } from "next";
import PurrPlayer from "@/components/PurrPlayer";

export const metadata: Metadata = {
  title: "Cat Sounds — purr, meow, chirp & trill generator",
  description:
    "Play synthesised cat sounds — a purr, meow, chirp and trill, generated live in your browser with the Web Audio API.",
};

export default function SoundsPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">Cat Sounds 🔊</h1>
      <p className="opacity-60 mb-6 text-sm">
        Tap a button — each sound is generated live in your browser (turn your volume up). A real
        cat purrs at roughly 25–30 Hz.
      </p>
      <PurrPlayer />
      <p className="opacity-40 text-xs mt-6 max-w-xl">
        These are playful synthesised approximations, not recordings of real cats.
      </p>
    </section>
  );
}
