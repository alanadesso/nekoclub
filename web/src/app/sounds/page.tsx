import type { Metadata } from "next";
import PurrPlayer from "@/components/PurrPlayer";

export const metadata: Metadata = {
  title: "Cat Sounds — real recordings + a purr/meow/chirp/trill generator",
  description:
    "Play real cat recordings (freely licensed from Wikimedia Commons) plus synthesised cat sounds — purr, meow, chirp and trill generated live in your browser with the Web Audio API.",
};

export default function SoundsPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">Cat Sounds</p>
      <h1 className="font-display text-3xl font-bold mb-2">Purr, meow, chirp &amp; trill 🔊</h1>
      <p className="text-sm text-foreground/70 mb-6">
        Real cat recordings (freely licensed from Wikimedia Commons) plus playful synthesised
        approximations generated live in your browser. Turn your volume up — a real cat purrs at
        roughly 25–30 Hz.
      </p>
      <PurrPlayer />
      <p className="text-xs text-foreground/50 mt-6 max-w-xl">
        Real recordings are credited to their Wikimedia Commons authors; the synthesised sounds are
        approximations, not recordings.
      </p>
    </section>
  );
}
