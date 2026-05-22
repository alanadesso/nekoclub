import Image from "next/image";

export type AffiliateProduct = {
  title: string;
  blurb: string;
  priceHint?: string;
  href?: string; // real product page (no affiliate tag yet)
  image?: string; // freely-licensed representative photo (Wikimedia Commons)
  imageCredit?: string; // licence, e.g. "CC BY-SA 3.0"
  imageHref?: string; // Commons file page
};

// Real product links (no affiliate tag yet) with freely-licensed representative
// images. Carries rel="sponsored nofollow" + a clear disclosure. Add an Amazon
// Associates / retailer tag to `href` when monetisation goes live.
export default function AffiliateCard({ product }: { product: AffiliateProduct }) {
  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col">
      {product.image && (
        <div className="relative aspect-[4/3] bg-black/5 dark:bg-white/5">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <span className="text-[10px] uppercase tracking-wide font-semibold text-accent-2">
          Affiliate pick
        </span>
        <h4 className="font-semibold leading-tight">{product.title}</h4>
        <p className="text-sm opacity-70">{product.blurb}</p>
        <div className="mt-auto pt-2 flex items-center justify-between">
          {product.priceHint && <span className="text-sm font-medium">{product.priceHint}</span>}
          <a
            href={product.href ?? "#"}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="text-sm font-semibold text-accent hover:underline"
          >
            View product →
          </a>
        </div>
        {product.imageCredit && (
          <a
            href={product.imageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] opacity-40 hover:underline w-fit"
          >
            Photo: {product.imageCredit} · Wikimedia Commons
          </a>
        )}
      </div>
    </div>
  );
}
