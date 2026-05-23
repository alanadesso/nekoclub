import type { Metadata } from "next";
import { TRACKS, CAT_ARTISTS, type Track } from "@/lib/catMusic";

export const metadata: Metadata = {
  title: "Cat Music Jukebox — songs about cats & cat-named artists",
  description:
    "The Lovecats, Year of the Cat, Honky Cat, Stray Cat Strut, Memory, Aristocats — plus Cat Stevens, Cat Power, Doja Cat, Stray Cats. Twenty-four tracks linking to official YouTube.",
};

const CATEGORY_LABELS: Record<Track["category"], string> = {
  "cat-in-title": "Cat in the title",
  "cat-artist": "Cat-named artist",
  "cat-themed": "Cat-themed",
};

const grouped = (["cat-in-title", "cat-artist", "cat-themed"] as const).map(
  (cat) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    items: TRACKS.filter((t) => t.category === cat),
  }),
);

export default function MusicPage() {
  return (
    <section className="flex flex-col gap-10">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat Music Jukebox 🎵
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">Twenty-four cat-tinged tracks</h1>
        <p className="text-foreground/70 text-sm">
          Songs that mention cats, are about cats, or are by someone with
          &ldquo;cat&rdquo; in their name. Each links to the official video.
        </p>
      </header>

      {grouped.map((g) =>
        g.items.length === 0 ? null : (
          <div key={g.category}>
            <h2 className="font-display text-2xl font-semibold mb-3">{g.label}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map((t) => (
                <li
                  key={`${t.title}-${t.artist}`}
                  className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold leading-tight">{t.title}</h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60 whitespace-nowrap">
                      {t.year ?? ""}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/85 font-semibold">{t.artist}</p>
                  <p className="text-sm text-foreground/75">{t.blurb}</p>
                  <div className="flex gap-3 mt-auto pt-2 text-xs">
                    {t.watch_url && (
                      <a
                        href={t.watch_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-semibold"
                      >
                        ▶ YouTube
                      </a>
                    )}
                    {t.spotify_url && (
                      <a
                        href={t.spotify_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-semibold"
                      >
                        🎧 Spotify
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ),
      )}

      <div>
        <h2 className="font-display text-2xl font-semibold mb-3">Cat-named artists</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {CAT_ARTISTS.map((a) => (
            <li
              key={a.name}
              className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-display text-lg font-semibold">{a.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/60">
                  {a.era}
                </span>
              </div>
              <p className="text-sm text-foreground/75">{a.blurb}</p>
              {a.site && (
                <a
                  href={a.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-primary hover:underline mt-1"
                >
                  Site →
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
