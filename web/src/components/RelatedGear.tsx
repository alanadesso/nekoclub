import AffiliateCard from "@/components/AffiliateCard";
import { productsByIds } from "@/lib/products";

/**
 * Small contextual affiliate strip for content pages: a sticker-panel with
 * 3–4 category-relevant products from lib/products.ts, the standard
 * disclosure pointer, and a link to the full /gear shelf. Server Component.
 */
export default function RelatedGear({
  heading = "Related gear",
  intro,
  ids,
}: {
  heading?: string;
  intro: string;
  ids: string[];
}) {
  const products = productsByIds(ids);
  if (products.length === 0) return null;
  return (
    <aside className="mt-12">
      <div className="sticker-panel px-5 py-5" data-tone="lime">
        <p className="font-mono text-xs uppercase tracking-[0.18em] mb-1">
          🛍 {heading}
        </p>
        <p className="text-sm text-[#14215A]/85 mb-4">{intro}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <AffiliateCard key={p.id} product={p} />
          ))}
        </div>
        <p className="font-mono text-[11px] mt-3 text-[#14215A]/75">
          Affiliate links — NekoClub may earn a commission, at no extra cost to you.{" "}
          <a href="/disclosure" className="font-semibold underline">
            Disclosure
          </a>{" "}
          ·{" "}
          <a href="/gear" className="font-semibold underline">
            Browse the full gear shelf →
          </a>
        </p>
      </div>
    </aside>
  );
}
