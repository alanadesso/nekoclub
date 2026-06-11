import type { Metadata } from "next";
import LiteEmbed from "@/components/LiteEmbed";
import { SCREEN, type Screen } from "@/lib/catScreen";

export const metadata: Metadata = {
  title: "Cats on Screen — Aristocats, Puss in Boots, Kedi, Tiger King",
  description:
    "Thirty-plus films, animations and TV shows starring cats — from The Aristocats and Puss in Boots to Kedi, Keanu, A Street Cat Named Bob, and Tiger King.",
};

const FORMAT_LABELS: Record<Screen["format"], string> = {
  film: "Film",
  "tv-series": "TV series",
  animation: "Animation",
  documentary: "Documentary",
  short: "Short",
};

export default function ScreenPage() {
  return (
    <section>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
        Cats on Screen 🎬
      </p>
      <h1 className="font-display mb-2">Cat-led films & shows</h1>
      <p className="text-foreground/70 mb-6 text-sm">
        A quick directory of cat-led films, shows and documentaries — animated,
        live-action, and the famously chaotic Cats (2019).
      </p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SCREEN.map((s) => (
          <li
            key={`${s.title}-${s.year}`}
            className="sticker-card rounded-md bg-surface p-4 flex flex-col gap-1.5"
          >
            {s.youtubeId && (
              <LiteEmbed
                youtubeId={s.youtubeId}
                title={`${s.title} — official trailer/clip`}
              />
            )}
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-lg font-semibold leading-tight">{s.title}</h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60 whitespace-nowrap">
                {s.year}
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-semibold rounded-sm border border-border bg-primary/15 text-primary px-2 py-0.5 w-fit">
              {FORMAT_LABELS[s.format]}
            </span>
            <p className="text-sm text-foreground/75">{s.blurb}</p>
            <p className="font-mono text-xs italic text-foreground/65">Notable cat: {s.notable_cat}</p>
            {s.source_url && (
              <a
                href={s.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-primary hover:underline mt-auto pt-1"
              >
                More →
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
