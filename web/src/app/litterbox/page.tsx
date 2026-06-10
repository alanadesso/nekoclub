import type { Metadata } from "next";
import LitterBox from "@/components/eggs/LitterBox";

// The secret-finds tracker. Deliberately noindex — it's an easter-egg page,
// not a content page.
export const metadata: Metadata = {
  title: "The Litter Box",
  description: "Every secret cat you've found on NekoClub, in one box.",
  robots: { index: false, follow: false },
};

export default function LitterBoxPage() {
  return (
    <section className="neko-fade-in">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">
        Secret finds
      </p>
      <h1 className="font-display mb-2">The Litter Box</h1>
      <p className="text-sm text-foreground/70 mb-8 max-w-xl">
        NekoClub hides a clowder of secrets. Found ones show up here; the rest
        only give you a cryptic hint. No spoilers — that&apos;s the fun part.
      </p>
      <LitterBox />
    </section>
  );
}
