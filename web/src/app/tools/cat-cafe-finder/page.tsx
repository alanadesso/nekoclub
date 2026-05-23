import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cat-Café Finder — coming soon",
  description:
    "A live cat-café map is on the way. Until then, here's a hand-picked starter list of famous cat cafés around the world.",
};

const STARTER_CAFES = [
  {
    city: "Tokyo, Japan",
    name: "Calico Cat Café Shinjuku",
    blurb:
      "The big famous one — multiple floors of cats overlooking Shinjuku. Reservations recommended on weekends.",
    href: "https://catcafe.jp/en/shinjuku/",
  },
  {
    city: "Paris, France",
    name: "Le Café des Chats",
    blurb: "Europe's first cat café — opened 2013 in the Marais.",
    href: "https://www.lecafedeschats.fr/",
  },
  {
    city: "London, UK",
    name: "Lady Dinah's Cat Emporium",
    blurb: "Whimsical Bethnal Green spot with rescued cats — book ahead.",
    href: "https://www.ladydinahs.com/",
  },
  {
    city: "Vienna, Austria",
    name: "Café Neko",
    blurb: "One of mainland Europe's earliest cat cafés (opened 2012).",
    href: "https://www.cafeneko.at/",
  },
  {
    city: "New York, USA",
    name: "Meow Parlour",
    blurb: "Lower East Side — all the cats are adoptable through KittyKind.",
    href: "https://www.meowparlour.com/",
  },
  {
    city: "San Francisco, USA",
    name: "KitTea Cat Café",
    blurb: "Tea-focused cat café in Hayes Valley — fully Cat Town–partnered.",
    href: "https://www.kittea.com/",
  },
  {
    city: "Bangkok, Thailand",
    name: "Caturday Cat Café",
    blurb: "Long-running cat café in Siam Square with rescued residents.",
    href: "https://www.facebook.com/caturdaycatcafe/",
  },
  {
    city: "Seoul, South Korea",
    name: "Bau House",
    blurb:
      "Hongdae's classic dog-and-cat café — separate cat-only rooms at the back.",
    href: "https://www.facebook.com/BauhausEnglish/",
  },
];

export default function CatCafePlaceholder() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat-Café Finder ☕🐱
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">Where to sip with cats</h1>
        <p className="text-foreground/70 text-sm">
          A live map by city is coming. Until then, here&rsquo;s a curated
          shortlist of well-known cat cafés worldwide.
        </p>
      </header>

      <div className="dither-hatch rounded-sm border-2 border-warning bg-warning/10 px-4 py-3 text-sm">
        ⚙️ <strong>Coming soon:</strong> a live map powered by{" "}
        <a
          href="https://developers.google.com/maps"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:underline"
        >
          Google Maps Places
        </a>{" "}
        with search by city and country. The page is awaiting an API key.
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {STARTER_CAFES.map((entry) => (
          <li
            key={entry.name}
            className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/60">
              {entry.city}
            </span>
            <span className="font-display text-lg font-semibold leading-tight">{entry.name}</span>
            <p className="text-sm text-foreground/75">{entry.blurb}</p>
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-primary hover:underline mt-auto pt-2"
            >
              Visit site →
            </a>
          </li>
        ))}
      </ul>

      <p className="font-mono text-xs text-foreground/55 mt-4">
        Etiquette: gentle, quiet, never wake a sleeping cat, and always wash your
        hands on the way in and out.
      </p>
    </section>
  );
}
