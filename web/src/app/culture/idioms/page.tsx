import type { Metadata } from "next";
import { IDIOMS } from "@/lib/idioms";

export const metadata: Metadata = {
  title: "Cat Idioms & Cat-ymology — where 40+ cat phrases come from",
  description:
    "Copycat, cool cat, fat cat, cat nap, cat burglar, herding cats, raining cats and dogs, let the cat out of the bag — and cat idioms in German, French, Italian, Spanish and Japanese.",
};

const ENGLISH = IDIOMS.filter((i) => !i.language || i.language === "English");
const NON_ENGLISH = IDIOMS.filter((i) => i.language && i.language !== "English");

export default function IdiomsPage() {
  return (
    <section className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat Idioms & Cat-ymology 💬
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">{IDIOMS.length} cat phrases</h1>
        <p className="text-foreground/70 text-sm">
          Where they came from and how to drop them in conversation.
        </p>
      </header>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">English idioms</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ENGLISH.map((i) => (
            <li
              key={i.phrase}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
            >
              <span className="font-display text-lg font-semibold">&ldquo;{i.phrase}&rdquo;</span>
              <p className="text-sm text-foreground/75">{i.origin}</p>
              <p className="font-mono text-xs italic text-foreground/65">Example: {i.example}</p>
            </li>
          ))}
        </ul>
      </div>

      {NON_ENGLISH.length > 0 && (
        <div>
          <h2 className="font-display text-2xl font-semibold mb-4">Cat idioms around the world</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {NON_ENGLISH.map((i) => (
              <li
                key={i.phrase}
                className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-semibold">&ldquo;{i.phrase}&rdquo;</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60">
                    {i.language}
                  </span>
                </div>
                {i.literal_translation && (
                  <p className="text-sm text-foreground/65 italic">
                    Literally: {i.literal_translation}
                  </p>
                )}
                <p className="text-sm text-foreground/75">{i.origin}</p>
                <p className="font-mono text-xs italic text-foreground/65">Example: {i.example}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
