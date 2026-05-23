import type { Metadata } from "next";
import {
  VACCINATION_SCHEDULE,
  VACCINES,
  DEWORMING,
  DISCLAIMER,
} from "@/lib/vaccinations";

export const metadata: Metadata = {
  title: "Cat Vaccination & Deworming Schedule",
  description:
    "A typical feline vaccination and deworming timetable, from 6-week kitten boosters through annual adult shots. Always confirm with your vet.",
};

export default function VaccinationsPage() {
  return (
    <section className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Vaccinations & Deworming 💉
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">A typical kitten schedule</h1>
        <p className="text-foreground/70 text-sm">
          A typical schedule — the actual one belongs to your vet, who knows the
          local diseases and your cat&rsquo;s lifestyle.
        </p>
      </header>

      <p className="dither-hatch rounded-sm border-2 border-warning bg-warning/10 px-4 py-2 text-sm">
        ⚠️ {DISCLAIMER}
      </p>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Vaccination timeline</h2>
        <ol className="flex flex-col gap-3">
          {VACCINATION_SCHEDULE.map((s, i) => (
            <li
              key={`${s.age}-${i}`}
              className="dither-frame rounded-md bg-surface p-4 flex gap-4"
            >
              <div className="font-display text-primary font-bold w-28 shrink-0">{s.age}</div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-1">
                  {s.vaccines.map((v) => (
                    <span
                      key={v}
                      className="font-mono text-xs font-semibold uppercase tracking-[0.14em] rounded-sm border border-border bg-secondary/15 text-secondary px-2 py-0.5"
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-foreground/80">{s.notes}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">What each vaccine protects against</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {VACCINES.map((v) => (
            <li
              key={v.code}
              className="dither-frame rounded-md bg-surface p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display text-lg font-semibold">{v.code}</span>
                <span
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] rounded-sm border border-border px-2 py-0.5 ${
                    v.type === "core"
                      ? "bg-primary/15 text-primary"
                      : "bg-surface-2 text-foreground/70"
                  }`}
                >
                  {v.type}
                </span>
              </div>
              <p className="text-sm text-foreground/85">{v.name}</p>
              <p className="text-xs text-foreground/65 mt-1.5">Protects: {v.protects}</p>
              <p className="text-xs text-foreground/65">Cadence: {v.cadence}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Deworming</h2>
        <ol className="flex flex-col gap-2">
          {DEWORMING.map((d, i) => (
            <li
              key={`${d.age}-${i}`}
              className="dither-frame rounded-md bg-surface p-3 text-sm flex gap-3"
            >
              <span className="font-display font-semibold w-24 shrink-0">{d.age}</span>
              <span className="font-mono text-xs text-foreground/70 w-32 shrink-0">{d.product}</span>
              <span className="text-foreground/80">{d.notes}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
