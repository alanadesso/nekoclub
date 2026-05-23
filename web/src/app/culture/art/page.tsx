import type { Metadata } from "next";
import Image from "next/image";
import { ART_WORKS, type ArtWork } from "@/lib/catArt";

export const metadata: Metadata = {
  title: "Cats in Art & Literature — Wain, Steinlen, Kuniyoshi, Eliot, Sōseki",
  description:
    "Cats from Louis Wain's electric tabbies and Steinlen's Chat Noir to T.S. Eliot's Old Possum, Sōseki's I Am a Cat, and Kuniyoshi's ukiyo-e cats — twenty-plus works with PD/CC images where available.",
};

function ArtCard({ work }: { work: ArtWork }) {
  return (
    <article className="rounded-xl border border-border bg-surface overflow-hidden flex flex-col">
      {work.image && (
        <div className="relative aspect-[4/3] bg-black/5 dark:bg-white/5">
          <Image
            src={work.image}
            alt={`${work.title} by ${work.artist}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        </div>
      )}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{work.title}</h3>
          <span className="text-[11px] uppercase tracking-wide opacity-60 whitespace-nowrap">
            {work.medium}
          </span>
        </div>
        <p className="text-sm opacity-85 font-medium">
          {work.artist}
          {work.year ? ` · ${work.year}` : ""}
        </p>
        <p className="text-sm opacity-70">{work.blurb}</p>
        <div className="flex gap-3 mt-auto pt-2 text-xs">
          {work.source_url && (
            <a
              href={work.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              More →
            </a>
          )}
          {work.imageCredit && (
            <a
              href={work.imageHref}
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-40 hover:underline"
            >
              Photo: {work.imageCredit}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ArtPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold mb-1">Cats in Art & Literature 🎨</h1>
      <p className="opacity-60 mb-6 text-sm">
        From Egyptian tombs to Murakami&rsquo;s novels, cats have never stopped
        wandering through art and literature. Here are twenty-plus works that
        wandered the best.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ART_WORKS.map((w) => (
          <ArtCard key={`${w.title}-${w.artist}`} work={w} />
        ))}
      </div>
    </section>
  );
}
