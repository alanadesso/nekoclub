import type { Metadata } from "next";
import Image from "next/image";
import { BRANDS, BRAND_CATEGORIES } from "@/lib/brands";
import { LEGENDS } from "@/lib/legends";
import { BREEDS } from "@/lib/breeds";
import { IDIOMS } from "@/lib/idioms";
import { BIG_CATS } from "@/lib/bigCats";
import { CAT_HOLIDAYS } from "@/lib/catCalendar";

export const metadata: Metadata = {
  title: "Random cat thing — spin for a brand, legend, breed or idiom",
  description:
    "One click and you get a random cat brand, legend, breed, idiom, big-cat species or cat holiday. Refresh for another spin.",
  // The whole point of this page is to vary per request — don't let search
  // engines index a random snapshot as canonical. Links inside the picked
  // card still get followed.
  robots: { index: false, follow: true },
};

// Force a fresh server render each visit so reloads actually re-spin.
export const dynamic = "force-dynamic";

type Pick =
  | { kind: "brand"; href: string; emoji: string; title: string; subtitle: string; blurb: string; image?: string; imageAlt?: string }
  | { kind: "legend"; href: string; emoji: string; title: string; subtitle: string; blurb: string; image?: string; imageAlt?: string }
  | { kind: "breed"; href: string; emoji: string; title: string; subtitle: string; blurb: string; image?: string; imageAlt?: string }
  | { kind: "idiom"; href: string; emoji: string; title: string; subtitle: string; blurb: string }
  | { kind: "big-cat"; href: string; emoji: string; title: string; subtitle: string; blurb: string; image?: string; imageAlt?: string }
  | { kind: "holiday"; href: string; emoji: string; title: string; subtitle: string; blurb: string };

const KIND_LABEL: Record<Pick["kind"], string> = {
  brand: "Cool cat brand",
  legend: "Cat legend",
  breed: "Cat breed",
  idiom: "Cat idiom",
  "big-cat": "Wild felid",
  holiday: "Cat holiday",
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function spin(): Pick {
  const kind = pickRandom([
    "brand",
    "legend",
    "breed",
    "idiom",
    "big-cat",
    "holiday",
  ] as const);

  if (kind === "brand") {
    const b = pickRandom(BRANDS);
    return {
      kind,
      href: "/brands",
      emoji: "🏷️",
      title: b.name,
      subtitle: BRAND_CATEGORIES[b.category]?.label ?? b.category,
      blurb: b.tagline,
    };
  }
  if (kind === "legend") {
    const all = LEGENDS.flatMap((c) =>
      c.items.map((i) => ({ ...i, category: c.title })),
    );
    const l = pickRandom(all);
    return {
      kind,
      href: "/legends",
      emoji: l.emoji,
      title: l.name,
      subtitle: `${l.category} · ${l.tag}`,
      blurb: l.blurb,
      image: l.image,
      imageAlt: l.name,
    };
  }
  if (kind === "breed") {
    const b = pickRandom(BREEDS);
    return {
      kind,
      href: "/breeds",
      emoji: b.emoji,
      title: b.name,
      subtitle: `Origin: ${b.origin}`,
      blurb: b.description.split(". ")[0] + ".",
      image: b.imageUrl,
      imageAlt: b.name,
    };
  }
  if (kind === "idiom") {
    const i = pickRandom(IDIOMS);
    return {
      kind,
      href: "/culture/idioms",
      emoji: "💬",
      title: `"${i.phrase}"`,
      subtitle: i.language ? `${i.language} idiom` : "English idiom",
      // The `example` field is a one-sentence usage; `origin` is a paragraph-
      // length etymology that doesn't fit the same card slot as other Picks.
      // Read the full etymology on /culture/idioms.
      blurb: i.example,
    };
  }
  if (kind === "big-cat") {
    const c = pickRandom(BIG_CATS);
    return {
      kind,
      href: "/culture/big-cats",
      emoji: "🐆",
      title: c.name,
      subtitle: `${c.scientific} · ${c.status}`,
      blurb: c.blurb,
      image: c.image,
      imageAlt: c.name,
    };
  }
  // holiday
  const h = pickRandom(CAT_HOLIDAYS);
  return {
    kind: "holiday",
    href: "/culture/calendar",
    emoji: h.emoji,
    title: h.name,
    subtitle: h.date,
    blurb: h.blurb,
  };
}

export default function RandomPage() {
  const p = spin();
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Random cat thing 🎲
        </p>
        <h1 className="font-display mb-2">
          A random something cat-shaped, every spin
        </h1>
        <p className="text-foreground/70 text-sm max-w-xl">
          Hit refresh (or click <strong>Spin again</strong>) and the site picks a fresh item from
          its catalog of brands, legends, breeds, idioms, wild felids and cat holidays.
        </p>
      </header>

      <article className="sticker-card rounded-lg bg-surface p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          {KIND_LABEL[p.kind]}
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold inline-flex items-baseline gap-2">
          <span aria-hidden>{p.emoji}</span>
          {p.title}
        </h2>
        <p className="text-foreground/65 text-sm mt-1">{p.subtitle}</p>

        {"image" in p && p.image && (
          <div className="mt-4 sticker-card rounded-md overflow-hidden bg-surface-2 max-w-md">
            {/* Wikimedia hot-link; fail-soft via Next/Image's onError fallback isn't
                needed here because the image URL is curated and verified in the source data. */}
            <Image
              src={p.image}
              alt={p.imageAlt ?? p.title}
              width={640}
              height={420}
              className="w-full h-auto object-cover"
              unoptimized
            />
          </div>
        )}

        <p className="text-foreground/85 mt-4 leading-relaxed">{p.blurb}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="/random"
            className="sticker-card inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 text-sm font-semibold rounded-md"
          >
            🎲 Spin again →
          </a>
          <a
            href={p.href}
            className="sticker-card inline-flex items-center gap-2 bg-surface-2 text-foreground px-5 py-2.5 text-sm font-semibold rounded-md"
          >
            See more {KIND_LABEL[p.kind].toLowerCase()}s →
          </a>
        </div>
      </article>
    </section>
  );
}
