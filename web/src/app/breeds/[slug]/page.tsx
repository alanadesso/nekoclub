import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { BREEDS } from "@/lib/breeds";
import RelatedGear from "@/components/RelatedGear";
import ShareButton from "@/components/ShareButton";
import Comments from "@/components/Comments";

export function generateStaticParams() {
  return BREEDS.map((b) => ({ slug: b.slug }));
}

// Trait bar component — renders a 1–5 filled bar.
function TraitBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/65 w-28 shrink-0">
        {label}
      </span>
      <div className="flex gap-1.5" role="img" aria-label={`${label}: ${value} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`h-4 w-7 rounded-sm border-2 border-border transition-colors ${
              i < value ? "bg-primary" : "bg-surface-2"
            }`}
          />
        ))}
      </div>
      <span className="font-mono text-[11px] text-foreground/55">{value}/5</span>
    </div>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const breed = BREEDS.find((b) => b.slug === slug);
  if (!breed) return {};

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const title = `${breed.name} Cat Breed — Profile, Traits & Photos | NekoClub`;
  const description = `${breed.description.slice(0, 160).trim()}…`;

  return {
    title,
    description,
    // og:image comes from the file-convention opengraph-image.tsx next door.
    openGraph: {
      title,
      description,
      type: "website",
      url: `${SITE_URL}/breeds/${breed.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function BreedDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const breed = BREEDS.find((b) => b.slug === slug);
  if (!breed) notFound();

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Breeds", item: `${SITE_URL}/breeds` },
      { "@type": "ListItem", position: 2, name: breed.name, item: `${SITE_URL}/breeds/${breed.slug}` },
    ],
  };

  return (
    <>
      <nav className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 mb-4">
        <Link href="/breeds" className="hover:text-primary hover:underline">
          ← All breeds
        </Link>
      </nav>

      {/* Hero */}
      <div className="grid gap-8 lg:grid-cols-2 mb-10">
        {/* Photo */}
        <div className="sticker-card overflow-hidden">
          {breed.imageUrl ? (
            <div className="relative aspect-[4/3] bg-surface-2">
              <Image
                src={breed.imageUrl}
                alt={breed.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          ) : (
            <div className="aspect-[4/3] bg-surface-2 grid place-items-center text-8xl" aria-hidden>
              {breed.emoji}
            </div>
          )}
          {breed.imageCredit && breed.imageHref && (
            <p className="px-4 py-2 font-mono text-[10px] text-foreground/45">
              📷{" "}
              <a
                href={breed.imageHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {breed.imageCredit}
              </a>{" "}
              · Wikimedia Commons
            </p>
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 mb-1">
              Breed Profile
            </p>
            <h1 className="font-display mb-1">
              {breed.emoji} {breed.name}
            </h1>
            {breed.aka && (
              <p className="font-mono text-xs text-foreground/55 mb-3">Also known as: {breed.aka}</p>
            )}
            <ShareButton
              menu
              title={breed.name}
              text={`${breed.emoji} ${breed.name} — breed profile on NekoClub`}
              url={`/breeds/${slug}`}
              media={breed.imageUrl}
            />
          </div>

          {/* Quick facts */}
          <div className="sticker-panel px-5 py-4" data-tone="lime">
            <p className="font-mono text-xs uppercase tracking-[0.18em] mb-3 text-[#14215A]/70">
              Quick facts
            </p>
            <dl className="grid gap-2">
              {[
                { label: "Origin", value: breed.origin },
                { label: "Coat", value: breed.coat },
                ...(breed.lifespan ? [{ label: "Lifespan", value: breed.lifespan }] : []),
              ].map((f) => (
                <div key={f.label} className="flex flex-wrap gap-x-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14215A]/65 w-20 shrink-0">
                    {f.label}
                  </dt>
                  <dd className="text-sm text-[#14215A] font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Temperament chips */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 mb-2">
              Temperament
            </p>
            <div className="flex flex-wrap gap-2">
              {breed.temperament.map((t) => (
                <span key={t} className="sticker-chip bg-surface border-border text-foreground">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Trait bars */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 mb-3">
              Trait ratings
            </p>
            <div className="flex flex-col gap-3">
              <TraitBar label="Energy" value={breed.energy} />
              <TraitBar label="Social" value={breed.social} />
              <TraitBar label="Adaptability" value={breed.adaptability} />
              <TraitBar label="Vocality" value={breed.vocality} />
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <section className="mb-10">
        <div className="sticker-panel px-6 py-5" data-tone="navy">
          <p className="font-mono text-xs uppercase tracking-[0.18em] mb-2 text-[#f1effa]/60">
            About this breed
          </p>
          <p className="text-[#f1effa] leading-relaxed">{breed.description}</p>
        </div>
      </section>

      {/* Grooming snapshot */}
      <section className="mb-10">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            {
              label: "Activity level",
              value: breed.activity,
              icon: "🏃",
              desc:
                breed.activity === "high"
                  ? "Needs daily play and enrichment"
                  : breed.activity === "medium"
                  ? "Moderate playtime works well"
                  : "Calm, prefers relaxed days",
            },
            {
              label: "Affection",
              value: breed.affection,
              icon: "🤗",
              desc:
                breed.affection === "high"
                  ? "Very people-focused and cuddly"
                  : breed.affection === "medium"
                  ? "Friendly but independent too"
                  : "Prefers affection on its terms",
            },
            {
              label: "Grooming",
              value: breed.grooming,
              icon: "🪮",
              desc:
                breed.grooming === "high"
                  ? "Daily brushing required"
                  : breed.grooming === "medium"
                  ? "Weekly brushing recommended"
                  : "Minimal — occasional combing",
            },
          ].map((item) => (
            <div key={item.label} className="sticker-card px-5 py-4 flex flex-col gap-1">
              <span className="text-2xl" aria-hidden>
                {item.icon}
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/55">
                {item.label}
              </p>
              <p className="font-display font-bold text-lg capitalize text-primary">{item.value}</p>
              <p className="text-xs text-foreground/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related gear */}
      <RelatedGear
        heading="Gear for this breed"
        intro={`Recommended cat gear for ${breed.name} owners — curated by NekoClub.`}
        ids={["da-bird", "feandrea-tree", "furminator", "drinkwell-platinum"]}
      />

      {/* Per-page comments — dormant (renders null) until Clerk + Upstash are configured. */}
      <Comments pageKey={`breed:${breed.slug}`} />

      {/* Breadcrumb + structured data */}
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c")}
      </script>
    </>
  );
}
