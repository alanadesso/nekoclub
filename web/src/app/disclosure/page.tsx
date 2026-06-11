import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "NekoClub uses affiliate links on /brands and product cards. This page explains how that works and what it changes for you (nothing — promise).",
};

export default function DisclosurePage() {
  return (
    <article className="max-w-2xl flex flex-col gap-4 text-[15px] leading-relaxed">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60">Site Policy</p>
      <h1 className="font-display">Affiliate Disclosure</h1>
      <p className="text-sm text-foreground/60">Last updated: May 2026</p>

      <h2 className="font-display text-xl font-semibold mt-4">The short version</h2>
      <p>
        Some links on NekoClub — most visibly on{" "}
        <a href="/brands" className="font-semibold text-primary hover:underline">
          /brands
        </a>{" "}
        and in the &ldquo;Cat-parent picks&rdquo; cards across the site — are{" "}
        <strong>affiliate links</strong>. If you click one and buy something, the
        retailer may pay NekoClub a small commission. You pay exactly the same
        price either way. That&rsquo;s it.
      </p>

      <h2 className="font-display text-xl font-semibold mt-4">Why we do it</h2>
      <p>
        NekoClub is free, ad-light, and run by humans (and cats). Affiliate
        commissions are the main way the site stays online without showing you
        invasive ads or selling your data. We never accept payment to write
        positive things about a product — recommendations reflect what we
        genuinely think is worth your time and money.
      </p>

      <h2 className="font-display text-xl font-semibold mt-4">How affiliate links are marked</h2>
      <ul className="list-disc pl-6 flex flex-col gap-1.5">
        <li>
          Every affiliate link carries the HTML attribute{" "}
          <code className="font-mono text-[13px] bg-surface px-1 py-0.5 rounded">
            rel=&quot;sponsored nofollow noopener noreferrer&quot;
          </code>{" "}
          so search engines and AI crawlers can identify them.
        </li>
        <li>
          Brand cards on{" "}
          <a href="/brands" className="font-semibold text-primary hover:underline">
            /brands
          </a>{" "}
          display a coloured badge showing whether the link is a live affiliate,
          an indirect link via Amazon Associates, a donation-only link, or no
          affiliate at all.
        </li>
        <li>
          We never disguise affiliate links as plain text or hide them in
          unrelated content.
        </li>
      </ul>

      <h2 className="font-display text-xl font-semibold mt-4">Networks we use</h2>
      <p>Where applicable, NekoClub participates in:</p>
      <ul className="list-disc pl-6 flex flex-col gap-1.5">
        <li>Amazon Associates (multiple regional storefronts)</li>
        <li>CJ Affiliate (Commission Junction)</li>
        <li>Awin / Adtraction</li>
        <li>Impact, Rakuten, Skimlinks</li>
        <li>Zazzle (creator marketplaces)</li>
      </ul>
      <p className="font-semibold">
        As an Amazon Associate I earn from qualifying purchases.
      </p>
      <p className="text-sm text-foreground/75">
        NekoClub also uses Skimlinks, a sub-affiliate platform that may automatically
        monetise links to certain retailers. This does not change what you pay, and
        NekoClub discloses all such arrangements here and on the relevant product cards.
      </p>
      <p>
        The full per-brand breakdown lives next to each card on{" "}
        <a href="/brands" className="font-semibold text-primary hover:underline">
          /brands
        </a>
        .
      </p>

      <h2 className="font-display text-xl font-semibold mt-4">What we don&rsquo;t do</h2>
      <ul className="list-disc pl-6 flex flex-col gap-1.5">
        <li>
          We don&rsquo;t inject affiliate links into editorial articles unless we
          would have linked to that page anyway.
        </li>
        <li>
          We don&rsquo;t recommend products we wouldn&rsquo;t let near our own
          cats.
        </li>
        <li>
          We don&rsquo;t track you. NekoClub uses privacy-friendly analytics
          only, and the click-out itself happens on the retailer&rsquo;s site,
          not ours.
        </li>
      </ul>

      <h2 className="font-display text-xl font-semibold mt-4">Health, food &amp; product claims</h2>
      <p>
        Everything you read on NekoClub is{" "}
        <strong>informational, not veterinary advice</strong>. If your cat has
        eaten something you&rsquo;re worried about, call your vet or an{" "}
        <a href="/tools/first-aid" className="font-semibold text-primary hover:underline">
          animal-poison hotline
        </a>{" "}
        first.
      </p>

      <h2 className="font-display text-xl font-semibold mt-4">Questions</h2>
      <p>
        Spotted a broken affiliate link, or want us to add a brand?{" "}
        <a
          href="https://github.com/alanadesso/cats/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:underline"
        >
          Open a GitHub issue
        </a>
        .
      </p>
    </article>
  );
}
