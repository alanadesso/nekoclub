import type { Metadata } from "next";
import Image from "next/image";
import { BRANDS, BRAND_CATEGORIES, FEATURED_BRANDS, type Brand, type BrandStatus } from "@/lib/brands";

export const metadata: Metadata = {
  title: "Cool Cat-Named Brands — PUMA, Caterpillar, Catbird, Hello Kitty & more",
  description:
    "Thirty-plus brands whose name, logo or aesthetic nods to a cat — from PUMA and Caterpillar Footwear to Hello Kitty, Pusheen, Jaguar, and Panthera. Plus our affiliate disclosure.",
  openGraph: {
    title: "Cool cat-named brands 🐾",
    description:
      "PUMA, Hello Kitty, Pusheen, Jaguar and 30+ more brands with a cat in their DNA — all in one showcase.",
    type: "website",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// ItemList of the showcased brands (name + url only — no fabricated ratings).
const brandListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cat-named and cat-aesthetic brands",
  url: `${SITE_URL}/brands`,
  numberOfItems: BRANDS.length,
  itemListElement: BRANDS.map((b, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: b.name,
    url: b.url,
  })),
};

const STATUS_META: Record<
  BrandStatus,
  { label: string; className: string }
> = {
  "live-affiliate": {
    label: "Live affiliate",
    className: "bg-success/15 text-success border border-success",
  },
  "indirect-via-amazon-etc": {
    label: "Indirect (Amazon etc.)",
    className: "bg-secondary text-[#14215A] border border-[#14215A]",
  },
  "no-affiliate": {
    label: "No affiliate",
    className: "bg-surface-2 text-foreground/70 border border-border",
  },
  "donation-only": {
    label: "Donation only",
    className: "bg-primary/15 text-primary border border-primary",
  },
};

function BrandCard({ brand }: { brand: Brand }) {
  const s = STATUS_META[brand.affiliate_status];
  const isAffiliate =
    brand.affiliate_status === "live-affiliate" ||
    brand.affiliate_status === "indirect-via-amazon-etc";
  return (
    <article className="sticker-card rounded-md bg-surface overflow-hidden flex flex-col">
      {brand.image && (
        <div className="relative aspect-[4/3] bg-surface-2 border-b-2 border-border">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight">{brand.name}</h3>
          <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] rounded-sm px-2 py-0.5 ${s.className} whitespace-nowrap`}>
            {s.label}
          </span>
        </div>
        <p className="text-sm text-foreground/80 font-semibold">{brand.tagline}</p>
        <p className="text-sm text-foreground/65">{brand.blurb}</p>
        {brand.affiliate_notes && (
          <p className="font-mono text-xs italic text-foreground/60 mt-1">{brand.affiliate_notes}</p>
        )}
        <div className="flex flex-wrap gap-1 mt-1">
          {brand.affiliate_networks?.map((n) => (
            <span
              key={n}
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/60"
            >
              {n}
            </span>
          ))}
        </div>
        <a
          href={brand.url}
          target="_blank"
          rel={isAffiliate ? "sponsored nofollow noopener noreferrer" : "noopener noreferrer"}
          className="text-sm font-semibold text-primary hover:underline mt-auto pt-2"
        >
          Visit {brand.name} →
        </a>
        {brand.imageCredit && (
          <a
            href={brand.imageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] text-foreground/45 hover:underline w-fit"
          >
            Photo: {brand.imageCredit}
          </a>
        )}
      </div>
    </article>
  );
}

export default function BrandsPage() {
  const byCategory = Object.entries(BRAND_CATEGORIES).map(([key, meta]) => ({
    key,
    meta,
    items: BRANDS.filter((b) => b.category === key),
  }));

  return (
    <section className="flex flex-col gap-10">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cool Cat Brands 🐾
        </p>
        <h1 className="font-display mb-2">Cat-named, cat-aesthetic</h1>
        <p className="text-foreground/70 text-sm">
          A showcase of brands whose name, logo or aesthetic nods to a cat —
          plus where to find them. Affiliate-supported. See our{" "}
          <a href="/disclosure" className="font-semibold text-primary hover:underline">
            affiliate disclosure
          </a>
          .
        </p>
      </header>

      {/* Cross-link to the product-level picks. */}
      <a
        href="/gear"
        className="sticker-panel block px-5 py-4 hover:-translate-y-0.5 transition-transform"
        data-tone="magenta"
      >
        <span className="font-display font-bold">
          Want specific picks, not just brands? → the gear shelf 🛍
        </span>
        <span className="block text-sm opacity-85 mt-0.5">
          20+ staff-picked products — toys, litter tech, fountains, carriers — with honest
          price bands.
        </span>
      </a>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-3">Featured</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_BRANDS.map((b) => (
            <BrandCard key={b.slug} brand={b} />
          ))}
        </div>
      </div>

      {byCategory.map((cat) =>
        cat.items.length === 0 ? null : (
          <div key={cat.key}>
            <h2 className="font-display text-2xl font-semibold mb-1 flex items-center gap-2">
              <span aria-hidden>{cat.meta.emoji}</span>
              {cat.meta.label}
            </h2>
            <p className="text-foreground/70 mb-4 text-sm">{cat.meta.intro}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((b) => (
                <BrandCard key={b.slug} brand={b} />
              ))}
            </div>
          </div>
        ),
      )}

      <p className="font-mono text-xs text-foreground/55">
        Affiliate links above carry{" "}
        <code className="font-mono text-[11px] bg-surface-2 border border-border px-1 py-0.5 rounded-sm">rel=&quot;sponsored nofollow&quot;</code>{" "}
        as required by major search engines. NekoClub may earn a commission when
        you buy through a live-affiliate link — at no extra cost to you. See{" "}
        <a href="/disclosure" className="font-semibold text-primary hover:underline">
          /disclosure
        </a>{" "}
        for the full breakdown.
      </p>

      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(brandListLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
