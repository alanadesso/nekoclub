import type { Metadata } from "next";
import { getCatImages } from "@/lib/catImages";

export const metadata: Metadata = {
  title: "Adopt a Cat — finder coming soon",
  description:
    "A location-aware adoption-finder is on the way. Until then, here are the best places to search for an adoptable cat near you.",
};

const DIRECT_LINKS = [
  {
    name: "Petfinder",
    blurb: "Largest US/Canada/Mexico adoption listing — 11,000+ shelters and rescues.",
    href: "https://www.petfinder.com/cats/",
    region: "US · CA · MX",
  },
  {
    name: "Adopt-a-Pet",
    blurb: "North America's other big listing site, run by The Petco Foundation.",
    href: "https://www.adoptapet.com/cat",
    region: "US · CA",
  },
  {
    name: "Cats Protection",
    blurb: "UK's largest cat charity — search by adoption centre or post code.",
    href: "https://www.cats.org.uk/find-a-cat",
    region: "UK",
  },
  {
    name: "Battersea",
    blurb: "London's storied animal shelter — meticulously matched adoptions.",
    href: "https://www.battersea.org.uk/cats",
    region: "UK",
  },
  {
    name: "Best Friends Animal Society",
    blurb: "US no-kill network — Sanctuary, Salt Lake, NYC, LA, Houston, Atlanta.",
    href: "https://bestfriends.org/adopt-a-pet",
    region: "US",
  },
];

export default async function AdoptionPlaceholder() {
  const [photo] = await getCatImages(1);
  return (
    <section className="flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-bold mb-1">Adopt a Cat 🏠</h1>
        <p className="opacity-60 text-sm">
          A location-aware finder powered by the Petfinder API is coming next.
          Until then, start here.
        </p>
      </header>

      {photo && (
        <div className="relative w-full max-h-72 overflow-hidden rounded-xl border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt="A hopeful cat"
            className="w-full h-72 object-cover"
          />
        </div>
      )}

      <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
        ⚙️ <strong>Coming soon:</strong> live search by location and breed via the{" "}
        <a
          href="https://www.petfinder.com/developers/"
          className="text-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Petfinder Developer API
        </a>
        . The page is awaiting an API key. The directory below works today.
      </div>

      <div>
        <h2 className="text-xl font-bold mb-3">Where to look right now</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {DIRECT_LINKS.map((entry) => (
            <li
              key={entry.name}
              className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold">{entry.name}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 bg-accent/15 text-accent">
                  {entry.region}
                </span>
              </div>
              <p className="text-sm opacity-75">{entry.blurb}</p>
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-accent hover:underline mt-auto pt-2"
              >
                Search adoptable cats →
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs opacity-50 mt-4">
        Adopting from a reputable shelter saves a life and is usually cheaper
        than buying. Avoid &ldquo;free to good home&rdquo; ads on classifieds —
        they're one of the main ways animals end up in unsafe situations.
      </p>
    </section>
  );
}
