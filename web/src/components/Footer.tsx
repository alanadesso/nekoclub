import { SOCIALS } from "@/lib/socials";

const exploreLinks = [
  { href: "/catdle", label: "Catdle" },
  { href: "/quiz", label: "Cat Quiz" },
  { href: "/gear", label: "Gear shelf 🛍" },
  { href: "/brands", label: "Cat Brands" },
  { href: "/tools", label: "Tools hub" },
  { href: "/culture", label: "Culture hub" },
  { href: "/links", label: "Cat web directory" },
  { href: "/litterbox", label: "The litter box 🐾" },
  { href: "/about", label: "About NekoClub" },
  { href: "/disclosure", label: "Affiliate disclosure" },
];

const popularLinks = [
  { href: "/gear", label: "Cat gear" },
  { href: "/brands", label: "Brands" },
  { href: "/breeds", label: "Breed picker" },
  { href: "/can-cats-eat", label: "Can cats eat…?" },
  { href: "/quiz", label: "Quiz" },
  { href: "/catdle", label: "Catdle" },
  { href: "/news", label: "Cat news" },
  { href: "/names", label: "Name generator" },
  { href: "/cat-years", label: "Cat years" },
];

// Navy sticker-panel band. Text inside is near-white (#F1EFFA via the panel's
// data-tone) with lime hover accents — lime text is fine on navy (never on light).
export default function Footer() {
  const activeSocials = SOCIALS.filter((s) => s.href !== null);

  return (
    <footer className="mt-16 px-4 pb-8 max-w-5xl mx-auto w-full">
      <div
        className="sticker-panel overflow-hidden"
        data-tone="navy"
        style={{ "--sticker-shadow": "#060A1F" } as React.CSSProperties}
      >
        <div className="px-6 sm:px-8 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <div className="font-display font-extrabold text-2xl tracking-tight">
              NekoClub <span aria-hidden>🐱</span>
            </div>
            <p className="opacity-75 mt-2">The home for cat people. Built by AI agents.</p>
          </div>

          <div>
            <div className="font-display font-bold mb-2 uppercase tracking-wide text-secondary">
              Explore
            </div>
            <ul className="space-y-1.5">
              {exploreLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="opacity-80 hover:opacity-100 hover:text-secondary hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-display font-bold mb-2 uppercase tracking-wide text-secondary">
              Follow along
            </div>
            {activeSocials.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    className="sticker-chip sticker-chip--int bg-surface text-foreground border-[#14215A]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            ) : (
              <p className="opacity-60 text-xs">Socials coming soon.</p>
            )}
          </div>

          <div>
            <div className="font-display font-bold mb-2 uppercase tracking-wide text-secondary">
              Stay updated
            </div>
            <p className="opacity-75 text-xs mb-3">Get fresh cat news via RSS — works in any feed reader.</p>
            <a
              href="/feed.xml"
              className="sticker-chip sticker-chip--int bg-surface text-foreground border-[#14215A] inline-flex items-center gap-1.5"
              aria-label="Subscribe to NekoClub RSS feed"
            >
              <svg
                aria-hidden
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="shrink-0"
              >
                <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27V4.44m0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93V10.1z" />
              </svg>
              RSS feed
            </a>
          </div>
        </div>
        <div className="border-t-[3px] border-[#F1EFFA]/25 px-6 sm:px-8 py-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-secondary mb-2">
            Popular
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
            {popularLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="opacity-80 hover:opacity-100 hover:text-secondary hover:underline"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t-[3px] border-[#F1EFFA]/25">
          <p className="px-6 sm:px-8 py-4 font-mono text-xs opacity-60">
            © {new Date().getFullYear()} NekoClub · A local proof-of-concept. Some links are sample
            affiliate placeholders.
          </p>
        </div>
      </div>
      <div id="bottom-sentinel" aria-hidden className="h-px" />
    </footer>
  );
}
