import type { Metadata } from "next";
import AffiliateCard from "@/components/AffiliateCard";
import ShareButton from "@/components/ShareButton";
import KineticDivider from "@/components/KineticDivider";
import { CAT_PRODUCTS, PRODUCT_CATEGORIES, type ProductCategory } from "@/lib/products";

const description =
  "Our staff-picked cat gear shelf: the toys, litter boxes, fountains, trees, carriers and gadgets cat people actually rave about — with honest price bands and real product links.";

export const metadata: Metadata = {
  title: "Cat Gear — staff-picked toys, tech & essentials",
  description,
  openGraph: {
    title: "The NekoClub Gear Shelf 🛍",
    description,
    type: "website",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// ItemList of real products (name + url only — we have no review/price data,
// so we don't fabricate offers or ratings).
const itemListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "NekoClub staff-picked cat gear",
  url: `${SITE_URL}/gear`,
  numberOfItems: CAT_PRODUCTS.length,
  itemListElement: CAT_PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.title,
    url: p.href,
  })),
};

export default function GearPage() {
  const byCategory = (Object.keys(PRODUCT_CATEGORIES) as ProductCategory[])
    .map((key) => ({
      key,
      meta: PRODUCT_CATEGORIES[key],
      items: CAT_PRODUCTS.filter((p) => p.category === key),
    }))
    .filter((c) => c.items.length > 0);

  return (
    <section className="flex flex-col gap-10">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted mb-1">
          The Gear Shelf 🛍
        </p>
        <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
          <h1 className="font-display">Cat gear we&apos;d actually buy</h1>
          <ShareButton menu title="The NekoClub Gear Shelf" text="Staff-picked cat gear cat people actually rave about 🛍🐾" url="/gear" />
        </div>
        <p className="text-sm text-foreground/70 max-w-2xl">
          {CAT_PRODUCTS.length} staff picks across {byCategory.length} categories — real
          products on their official store pages, with honest price bands. These are
          affiliate links: NekoClub may earn a commission at no extra cost to you. Full
          details in our{" "}
          <a href="/disclosure" className="font-semibold text-primary hover:underline">
            affiliate disclosure
          </a>
          . Hunting cat-themed fashion &amp; lifestyle labels instead? That&apos;s the{" "}
          <a href="/brands" className="font-semibold text-primary hover:underline">
            Brands showcase
          </a>
          .
        </p>
      </header>

      <KineticDivider word="TREAT YOURSELF" tone="magenta" className="my-0" />

      {byCategory.map((cat) => (
        <div key={cat.key}>
          <h2 className="font-display text-2xl font-bold mb-1 flex items-center gap-2">
            <span aria-hidden>{cat.meta.emoji}</span>
            {cat.meta.label}
          </h2>
          <p className="text-sm text-foreground/70 mb-4">{cat.meta.intro}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cat.items.map((p) => (
              <AffiliateCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ))}

      <p className="font-mono text-xs text-foreground/55">
        Product links above carry{" "}
        <code className="font-mono text-[11px] bg-surface-2 border border-border px-1 py-0.5 rounded-sm">
          rel=&quot;sponsored nofollow&quot;
        </code>
        . Price bands ($–$$$) are rough orientation, not quotes — check the store for
        current pricing. See{" "}
        <a href="/disclosure" className="font-semibold text-primary hover:underline">
          /disclosure
        </a>{" "}
        for how affiliate links work here.
      </p>

      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(itemListLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
