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
      <h1 className="text-2xl font-bold mb-1">Cat Sounds 🔊</h1>
      <p className="opacity-60 mb-6 text-sm">
        Real cat recordings (freely licensed from Wikimedia Commons) plus playful synthesised
        approximations generated live in your browser. Turn your volume up — a real cat purrs at
        roughly 25–30 Hz.
      </p>
      <PurrPlayer />
      <p className="opacity-40 text-xs mt-6 max-w-xl">
        Real recordings are credited to their Wikimedia Commons authors; the synthesised sounds are
        approximations, not recordings.
      </p>
    </section>
  );
}
