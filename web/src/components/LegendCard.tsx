import Image from "next/image";
import type { Legend } from "@/lib/legends";

export default function LegendCard({ legend }: { legend: Legend }) {
  return (
    <article className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1 hover:shadow-md transition">
      {legend.image && (
        // Freely-licensed Commons image (PD/CC). object-contain shows it in full
        // (never cropped); the neutral box keeps card heights consistent.
        <div className="relative -mx-4 -mt-4 mb-2 aspect-[4/3] overflow-hidden rounded-t-xl bg-black/5 dark:bg-white/5">
          <Image
            src={legend.image}
            alt={legend.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain"
          />
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="text-2xl" aria-hidden>
          {legend.emoji}
        </span>
        <div>
          <h3 className="font-semibold leading-tight">{legend.name}</h3>
          <span className="text-[10px] uppercase tracking-wide opacity-50">{legend.tag}</span>
        </div>
      </div>
      <p className="text-sm opacity-75 mt-1">{legend.blurb}</p>
      {legend.imageCredit && (
        <a
          href={legend.imageHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] opacity-40 hover:underline w-fit"
        >
          Image: {legend.imageCredit} · Wikimedia Commons
        </a>
      )}
      {legend.source_url && (
        <a
          href={legend.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 text-sm text-pink-600 dark:text-pink-300 hover:underline w-fit"
        >
          Learn more →
        </a>
      )}
    </article>
  );
}
