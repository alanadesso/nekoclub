import type { Metadata } from "next";
import Image from "next/image";
import LiteEmbed from "@/components/LiteEmbed";
import { FAMOUS_CATS, type FamousCat } from "@/lib/famousCats";

export const metadata: Metadata = {
  title: "Famous Cats in History — Larry, Tama, Choupette, Félicette",
  description:
    "Twenty-four cats who made history — UK government mousers Larry and Palmerston, Japan's stationmaster Tama, Choupette, Félicette (first cat in space), the cloned CC, and more.",
};

function FamousCard({ cat }: { cat: FamousCat }) {
  return (
    <article className="sticker-card rounded-md bg-surface overflow-hidden flex flex-col">
      {cat.image ? (
        <div className="relative aspect-[4/3] bg-surface-2 border-b-2 border-border">
          <Image
            src={cat.image}
            alt={cat.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      ) : (
        cat.youtubeId && (
          <div className="p-3 pb-0">
            <LiteEmbed
              youtubeId={cat.youtubeId}
              title={`${cat.name} — famous video`}
            />
          </div>
        )
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-bold text-xl leading-tight">{cat.name}</h3>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60 whitespace-nowrap">
            {cat.era}
          </span>
        </div>
        <p className="text-sm text-foreground/85 font-semibold">{cat.role}</p>
        <p className="text-sm text-foreground/75">{cat.story}</p>
        {cat.legacy && (
          <p className="font-mono text-xs italic text-foreground/65 mt-1">Legacy: {cat.legacy}</p>
        )}
        <div className="flex gap-3 mt-auto pt-2 text-xs">
          {cat.source_url && (
            <a
              href={cat.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              More →
            </a>
          )}
          {cat.imageCredit && (
            <a
              href={cat.imageHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-foreground/45 hover:underline"
            >
              Photo: {cat.imageCredit}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function FamousPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Famous Cats in History ⭐
      </p>
      <h1 className="font-display mb-2">Governors, sailors, astronauts</h1>
      <p className="text-foreground/70 mb-6 text-sm">
        Cats who ran governments, sailed oceans, went to space, and were cloned —
        in roughly that order.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FAMOUS_CATS.map((c) => (
          <FamousCard key={c.name} cat={c} />
        ))}
      </div>
    </section>
  );
}
