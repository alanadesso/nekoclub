import type { Metadata } from "next";
import { COAT_PATTERNS, COAT_GENETICS } from "@/lib/coats";
import { getCatImages } from "@/lib/catImages";

export const metadata: Metadata = {
  title: "Cat Coat & Pattern Guide — tabby, calico, tortie, tuxedo",
  description:
    "Identify the eleven main cat coat patterns — tabby, calico, tortoiseshell, tuxedo, colourpoint, bicolour, solid, smoke, pointed, van, harlequin — plus a beginner-friendly coat-genetics primer.",
};

export default async function CoatsPage() {
  const [photo] = await getCatImages(1);
  return (
    <section className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Coat & Pattern Guide 🎨
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">Eleven coats, one cat</h1>
        <p className="text-foreground/70 text-sm">
          The patterns you&rsquo;ll meet most often, with a quick primer on the
          genes underneath.
        </p>
      </header>

      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo}
          alt="A patterned cat"
          className="dither-frame w-full max-h-72 object-cover rounded-md"
        />
      )}

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Patterns</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {COAT_PATTERNS.map((p) => (
            <li
              key={p.slug}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden>{p.emoji}</span>
                <span className="font-display text-lg font-semibold">{p.name}</span>
              </div>
              <p className="text-sm text-foreground/80">{p.blurb}</p>
              <ul className="text-sm text-foreground/70 list-disc pl-5">
                {p.signs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="font-mono text-xs italic text-foreground/65">{p.trivia}</p>
              {p.example_breeds?.length ? (
                <p className="font-mono text-xs text-foreground/55">
                  Often seen in: {p.example_breeds.join(", ")}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">A short genetics primer</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {COAT_GENETICS.map((g) => (
            <div
              key={g.key}
              className="dither-frame rounded-md bg-surface p-4"
            >
              <dt className="font-display text-lg font-semibold">{g.label}</dt>
              <dd className="text-sm text-foreground/75 mt-1">{g.explainer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
