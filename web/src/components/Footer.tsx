// Placeholders for future social, newsletter, and accounts. Nothing here is wired
// up yet — links go to "#", the newsletter button is inert. Real versions land later.
const socials = ["X", "IG", "YouTube", "TikTok", "Reddit"];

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

// Second internal-linking row: the high-value pages, kept compact as chips.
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
            {/* future: user accounts */}
            <button
              type="button"
              disabled
              className="sticker-chip mt-3 bg-surface text-foreground border-[#14215A] opacity-50 cursor-not-allowed"
              title="Coming soon"
            >
              Sign in — soon
            </button>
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
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={`${s} (coming soon)`}
                  title="Coming soon"
                  className="sticker-chip sticker-chip--int bg-surface text-foreground border-[#14215A]"
                >
                  {s}
                </a>
              ))}
            </div>
            {/* future: community feed, comments, voting */}
            <p className="opacity-60 text-xs mt-3">Community &amp; profiles coming soon.</p>
          </div>

          <div>
            <div className="font-display font-bold mb-2 uppercase tracking-wide text-secondary">
              Weekly cat digest
            </div>
            <p className="opacity-75 text-xs mb-2">Get the best cat content in your inbox (soon).</p>
            {/* Placeholder only — not wired to any backend. */}
            <form className="flex gap-2" aria-label="Newsletter signup (coming soon)">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 min-w-0 rounded-full border-2 border-[#F1EFFA]/40 bg-surface text-foreground px-3 py-1.5 text-xs focus:outline-none focus:border-secondary"
                aria-label="Email address"
              />
              <button
                type="button"
                title="Coming soon"
                className="sticker-chip bg-primary-pop text-white border-[#14215A]"
              >
                Notify
              </button>
            </form>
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
