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
        <h1 className="text-2xl font-bold mb-1">Cat Idioms & Cat-ymology 💬</h1>
        <p className="opacity-60 text-sm">
          {IDIOMS.length} cat phrases — where they came from and how to drop
          them in conversation.
        </p>
      </header>

      <div>
        <h2 className="text-xl font-bold mb-4">English idioms</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ENGLISH.map((i) => (
            <li
              key={i.phrase}
              className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5"
            >
              <span className="font-semibold">&ldquo;{i.phrase}&rdquo;</span>
              <p className="text-sm opacity-75">{i.origin}</p>
              <p className="text-xs italic opacity-60">Example: {i.example}</p>
            </li>
          ))}
        </ul>
      </div>

      {NON_ENGLISH.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Cat idioms around the world</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {NON_ENGLISH.map((i) => (
              <li
                key={i.phrase}
                className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">&ldquo;{i.phrase}&rdquo;</span>
                  <span className="text-[11px] uppercase tracking-wide opacity-60">
                    {i.language}
                  </span>
                </div>
                {i.literal_translation && (
                  <p className="text-sm opacity-65 italic">
                    Literally: {i.literal_translation}
                  </p>
                )}
                <p className="text-sm opacity-75">{i.origin}</p>
                <p className="text-xs italic opacity-60">Example: {i.example}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
