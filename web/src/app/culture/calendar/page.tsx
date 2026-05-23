import type { Metadata } from "next";
import { CAT_HOLIDAYS } from "@/lib/catCalendar";

export const metadata: Metadata = {
  title: "Cat Calendar — International Cat Day & every cat holiday",
  description:
    "International Cat Day (Aug 8), Black Cat Appreciation Day, Hug Your Cat Day, World Spay Day, Take Your Cat to the Vet Day, Caturday — and twenty more excuses to celebrate.",
};

export default function CalendarPage() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat Calendar 📆
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">
          {CAT_HOLIDAYS.length} reasons to celebrate
        </h1>
        <p className="text-foreground/70 text-sm">
          Cat holidays, observances and quietly absurd mini-festivals around
          the world.
        </p>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CAT_HOLIDAYS.map((h) => (
          <li
            key={h.name}
            className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
          >
            <div className="flex items-start gap-2">
              <span aria-hidden className="text-2xl">
                {h.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-lg font-semibold leading-tight">{h.name}</h3>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-foreground/60">{h.date}</p>
              </div>
            </div>
            <p className="text-sm text-foreground/75">{h.blurb}</p>
            {h.origin && <p className="font-mono text-xs italic text-foreground/60">{h.origin}</p>}
            {h.founded_by && (
              <p className="text-xs text-foreground/65">
                Founded by: <strong>{h.founded_by}</strong>
              </p>
            )}
            {h.source_url && (
              <a
                href={h.source_url}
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
