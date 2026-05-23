import type { Metadata } from "next";
import { EMERGENCIES, KIT_ITEMS, POISON_HOTLINES, DISCLAIMER } from "@/lib/firstAid";

export const metadata: Metadata = {
  title: "Cat First-Aid & Emergencies — what to do until the vet",
  description:
    "Quick reference for cat emergencies — choking, bleeding, heatstroke, seizure, poisoning, urinary blockage, breathing trouble. Educational only; always call your vet.",
};

const URGENCY_META: Record<
  "vet-now" | "vet-today" | "watch-and-call",
  { label: string; className: string }
> = {
  "vet-now": { label: "Vet NOW", className: "bg-danger/15 text-danger border border-danger" },
  "vet-today": { label: "Vet today", className: "bg-warning/15 text-warning border border-warning" },
  "watch-and-call": { label: "Watch & call", className: "bg-success/15 text-success border border-success" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: EMERGENCIES.slice(0, 6).map((e) => ({
    "@type": "Question",
    name: `What should I do if my cat has ${e.title.toLowerCase()}?`,
    acceptedAnswer: {
      "@type": "Answer",
      text: `${e.signs.join(" ")} ${e.whatToDo.join(" ")} ${DISCLAIMER}`,
    },
  })),
};

export default function FirstAidPage() {
  return (
    <section className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat First-Aid 🚨
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">Until you reach the vet</h1>
        <p className="text-foreground/70 text-sm">
          Quick steps to keep your cat safe until you reach a vet.
        </p>
      </header>

      <p className="dither-hatch rounded-sm border-2 border-danger bg-danger/10 px-4 py-3 text-sm font-medium">
        🩺 {DISCLAIMER}
      </p>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Poison hotlines</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {POISON_HOTLINES.map((h) => (
            <li
              key={`${h.region}-${h.name}`}
              className="dither-frame rounded-md bg-surface p-3 text-sm"
            >
              <div className="flex items-center justify-between mb-0.5">
                <span className="font-display font-semibold">{h.name}</span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/60">
                  {h.region}
                </span>
              </div>
              <a href={`tel:${h.phone.replace(/\s+/g, "")}`} className="font-mono text-primary hover:underline">
                {h.phone}
              </a>
              <a
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-foreground/60 hover:underline ml-2"
              >
                site →
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">Emergencies</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {EMERGENCIES.map((e) => {
            const u = URGENCY_META[e.urgency];
            return (
              <li
                key={e.slug}
                className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-semibold flex items-center gap-1.5">
                    <span aria-hidden>{e.emoji}</span> {e.title}
                  </span>
                  <span className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] rounded-sm px-2 py-0.5 ${u.className}`}>
                    {u.label}
                  </span>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 font-semibold mb-1">
                    Signs
                  </p>
                  <ul className="text-sm text-foreground/80 list-disc pl-5">
                    {e.signs.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 font-semibold mb-1">
                    What to do
                  </p>
                  <ol className="text-sm text-foreground/80 list-decimal pl-5">
                    {e.whatToDo.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
                {e.whatNotToDo.length > 0 && (
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/55 font-semibold mb-1">
                      What NOT to do
                    </p>
                    <ul className="text-sm text-foreground/80 list-disc pl-5">
                      {e.whatNotToDo.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold mb-4">First-aid kit checklist</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {KIT_ITEMS.map((k) => (
            <li
              key={k.item}
              className="dither-frame rounded-md bg-surface p-3 text-sm flex flex-col"
            >
              <span className="font-display font-semibold">{k.item}</span>
              <span className="text-foreground/65 text-xs">{k.why}</span>
            </li>
          ))}
        </ul>
      </div>

      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd).replace(/</g, "\\u003c")}
      </script>
    </section>
  );
}
