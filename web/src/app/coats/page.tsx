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
        <h1 className="text-2xl font-bold mb-1">Coat & Pattern Guide 🎨</h1>
        <p className="opacity-60 text-sm">
          The eleven coat patterns you&rsquo;ll meet most often, with a quick
          primer on the genes underneath.
        </p>
      </header>

      {photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo}
          alt="A patterned cat"
          className="w-full max-h-72 object-cover rounded-xl border border-border"
        />
      )}

      <div>
        <h2 className="text-xl font-bold mb-4">Patterns</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {COAT_PATTERNS.map((p) => (
            <li
              key={p.slug}
              className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden>{p.emoji}</span>
                <span className="font-semibold">{p.name}</span>
              </div>
              <p className="text-sm opacity-80">{p.blurb}</p>
              <ul className="text-sm opacity-70 list-disc pl-5">
                {p.signs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="text-xs italic opacity-60">{p.trivia}</p>
              {p.example_breeds?.length ? (
                <p className="text-xs opacity-50">
                  Often seen in: {p.example_breeds.join(", ")}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">A short genetics primer</h2>
        <dl className="grid gap-3 sm:grid-cols-2">
          {COAT_GENETICS.map((g) => (
            <div
              key={g.key}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <dt className="font-semibold">{g.label}</dt>
              <dd className="text-sm opacity-75 mt-1">{g.explainer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
