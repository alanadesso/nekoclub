export type AffiliateProduct = {
  title: string;
  blurb: string;
  priceHint?: string;
  href?: string; // dummy placeholder for now
};

// Placeholder affiliate card. Links are sample/dummy and carry rel="sponsored nofollow".
// Wire real affiliate URLs + a proper disclosure page when monetisation goes live.
export default function AffiliateCard({ product }: { product: AffiliateProduct }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5">
      <span className="text-[10px] uppercase tracking-wide font-semibold text-accent-2">
        Sample affiliate
      </span>
      <h4 className="font-semibold leading-tight">{product.title}</h4>
      <p className="text-sm opacity-70">{product.blurb}</p>
      <div className="mt-2 flex items-center justify-between">
        {product.priceHint && <span className="text-sm font-medium">{product.priceHint}</span>}
        <a
          href={product.href ?? "https://example.com/?ref=nekoclub-demo"}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="text-sm font-semibold text-accent hover:underline"
        >
          View →
        </a>
      </div>
    </div>
  );
}
