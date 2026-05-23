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
        <h1 className="text-2xl font-bold mb-1">Vaccinations & Deworming 💉</h1>
        <p className="opacity-60 text-sm">
          A typical schedule — the actual one belongs to your vet, who knows the
          local diseases and your cat&rsquo;s lifestyle.
        </p>
      </header>

      <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm">
        ⚠️ {DISCLAIMER}
      </p>

      <div>
        <h2 className="text-xl font-bold mb-4">Vaccination timeline</h2>
        <ol className="flex flex-col gap-3">
          {VACCINATION_SCHEDULE.map((s, i) => (
            <li
              key={`${s.age}-${i}`}
              className="rounded-xl border border-border bg-surface p-4 flex gap-4"
            >
              <div className="text-accent font-bold w-28 shrink-0">{s.age}</div>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-1">
                  {s.vaccines.map((v) => (
                    <span
                      key={v}
                      className="text-xs font-semibold rounded-full px-2 py-0.5 bg-accent-2/15 text-accent-2"
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <p className="text-sm opacity-80">{s.notes}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">What each vaccine protects against</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {VACCINES.map((v) => (
            <li
              key={v.code}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold">{v.code}</span>
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${
                    v.type === "core"
                      ? "bg-accent/15 text-accent"
                      : "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {v.type}
                </span>
              </div>
              <p className="text-sm opacity-85">{v.name}</p>
              <p className="text-xs opacity-65 mt-1.5">Protects: {v.protects}</p>
              <p className="text-xs opacity-65">Cadence: {v.cadence}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Deworming</h2>
        <ol className="flex flex-col gap-2">
          {DEWORMING.map((d, i) => (
            <li
              key={`${d.age}-${i}`}
              className="rounded-xl border border-border bg-surface p-3 text-sm flex gap-3"
            >
              <span className="font-semibold w-24 shrink-0">{d.age}</span>
              <span className="font-mono text-xs opacity-70 w-32 shrink-0">{d.product}</span>
              <span className="opacity-80">{d.notes}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
