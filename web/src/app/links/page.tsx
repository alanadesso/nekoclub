import type { Metadata } from "next";
import { CAT_LINKS, type CatLink } from "@/lib/catLinks";

export const metadata: Metadata = {
  title: "Curated Cat Web Directory — the best of the cat internet",
  description:
    "A hand-picked, vetted directory of the best cat sites on the web — feline-health authorities, adoption networks, communities, conservation charities, shelter livecams, breed registries, and standout creators.",
};

const TRUST_META: Record<CatLink["trust"], { label: string; className: string }> = {
  official: {
    label: "Official",
    className: "bg-primary/15 text-primary border border-primary",
  },
  "reputable-nonprofit": {
    label: "Nonprofit",
    className: "bg-success/15 text-success border border-success",
  },
  "reputable-community": {
    label: "Community",
    className: "bg-secondary/15 text-secondary border border-secondary",
  },
  creator: {
    label: "Creator",
    className: "bg-warning/15 text-warning border border-warning",
  },
};

export default function LinksPage() {
  return (
    <section className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 mb-1">
          Cat Web Directory 🔗
        </p>
        <h1 className="font-display text-3xl font-bold mb-2">The best of the cat internet</h1>
        <p className="text-foreground/70 text-sm">
          Hand-picked and vetted. Link-out only — we never republish content
          from these sites.
        </p>
      </header>

      <nav className="dither-frame rounded-md bg-surface p-4">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-foreground/60 font-semibold mb-2">
          Jump to a section
        </p>
        <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
          {CAT_LINKS.map((s) => (
            <li key={s.category}>
              <a
                href={`#${s.category}`}
                className="font-semibold text-primary hover:underline"
              >
                {s.emoji} {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {CAT_LINKS.map((section) => (
        <div key={section.category} id={section.category}>
          <h2 className="font-display text-2xl font-semibold mb-1 flex items-center gap-2">
            <span aria-hidden>{section.emoji}</span>
            {section.title}
          </h2>
          <p className="text-foreground/70 mb-4 text-sm">{section.intro}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {section.links.map((link) => {
              const t = TRUST_META[link.trust];
              return (
                <li
                  key={link.url}
                  className="dither-frame rounded-md bg-surface p-4 flex flex-col gap-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display font-semibold text-primary hover:underline"
                    >
                      {link.name} →
                    </a>
                    <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] rounded-sm px-2 py-0.5 ${t.className} whitespace-nowrap`}>
                      {t.label}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/75">{link.blurb}</p>
                  <div className="flex items-center gap-2 mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground/60">
                    {link.region && <span>{link.region}</span>}
                    {link.tags?.map((tag) => (
                      <span key={tag}>#{tag}</span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <p className="font-mono text-xs text-foreground/55">
        Broken link or missing the obvious-best resource?{" "}
        <a
          href="https://github.com/alanadesso/cats/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary hover:underline"
        >
          Open an issue
        </a>
        .
      </p>
    </section>
  );
}
