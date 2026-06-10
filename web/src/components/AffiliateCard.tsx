import Image from "next/image";

export type AffiliateProduct = {
  title: string;
  blurb: string;
  priceHint?: string;
  href?: string; // real product page (no affiliate tag yet)
  image?: string; // freely-licensed representative photo (Wikimedia Commons)
  imageCredit?: string; // licence, e.g. "CC BY-SA 3.0"
  imageHref?: string; // Commons file page
  emoji?: string; // tile fallback when no freely-licensed photo exists (we never hotlink retailer images)
};

// Real product links (no affiliate tag yet) with freely-licensed representative
// images. Carries rel="sponsored nofollow" + a clear disclosure. Add an Amazon
// Associates / retailer tag to `href` when monetisation goes live.
export default function AffiliateCard({ product }: { product: AffiliateProduct }) {
  return (
    <div className="sticker-card bg-surface overflow-hidden flex flex-col">
      {product.image ? (
        <div className="relative aspect-[4/3] bg-surface-2 border-b-[3px] border-border">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        </div>
      ) : product.emoji ? (
        <div
          aria-hidden
          className="aspect-[4/3] bg-surface-2 border-b-[3px] border-border grid place-items-center text-6xl"
        >
          {product.emoji}
        </div>
      ) : null}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        {/* Lime is a surface, never light-bg text — chip with navy text. */}
        <span className="sticker-chip w-fit bg-secondary text-[#14215A] border-[#14215A]">
          Affiliate pick
        </span>
        <h4 className="font-display text-lg font-bold leading-tight">{product.title}</h4>
        <p className="text-sm text-foreground/75">{product.blurb}</p>
        <div className="mt-auto pt-2 flex items-center justify-between">
          {product.priceHint && (
            <span className="font-mono text-sm font-medium">{product.priceHint}</span>
          )}
          <a
            href={product.href ?? "#"}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="text-sm font-semibold text-primary hover:underline"
          >
            View product →
          </a>
        </div>
        {product.imageCredit && (
          <a
            href={product.imageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] text-foreground/40 hover:underline w-fit"
          >
            Photo: {product.imageCredit} · Wikimedia Commons
          </a>
        )}
      </div>
    </div>
  );
}
