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
    className: "bg-accent/15 text-accent",
  },
  "reputable-nonprofit": {
    label: "Nonprofit",
    className: "bg-green-500/15 text-green-700 dark:text-green-300",
  },
  "reputable-community": {
    label: "Community",
    className: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  },
  creator: {
    label: "Creator",
    className: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  },
};

export default function LinksPage() {
  return (
    <section className="flex flex-col gap-8">
      <header>
        <h1 className="text-2xl font-bold mb-1">Cat Web Directory 🔗</h1>
        <p className="opacity-60 text-sm">
          The best of the cat internet, hand-picked and vetted. Link-out only —
          we never republish content from these sites.
        </p>
      </header>

      <nav className="rounded-xl border border-border bg-surface p-4">
        <p className="text-xs uppercase tracking-wide opacity-60 font-semibold mb-2">
          Jump to a section
        </p>
        <ul className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm">
          {CAT_LINKS.map((s) => (
            <li key={s.category}>
              <a
                href={`#${s.category}`}
                className="text-accent hover:underline"
              >
                {s.emoji} {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {CAT_LINKS.map((section) => (
        <div key={section.category} id={section.category}>
          <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
            <span aria-hidden>{section.emoji}</span>
            {section.title}
          </h2>
          <p className="opacity-60 mb-4 text-sm">{section.intro}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {section.links.map((link) => {
              const t = TRUST_META[link.trust];
              return (
                <li
                  key={link.url}
                  className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-accent hover:underline"
                    >
                      {link.name} →
                    </a>
                    <span className={`text-[10px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 ${t.className} whitespace-nowrap`}>
                      {t.label}
                    </span>
                  </div>
                  <p className="text-sm opacity-75">{link.blurb}</p>
                  <div className="flex items-center gap-2 mt-1 text-[10px] uppercase tracking-wide opacity-60">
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

      <p className="text-xs opacity-50">
        Broken link or missing the obvious-best resource?{" "}
        <a
          href="https://github.com/alanadesso/cats/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          Open an issue
        </a>
        .
      </p>
    </section>
  );
}
