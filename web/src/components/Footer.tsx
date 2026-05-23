// Placeholders for future social, newsletter, and accounts. Nothing here is wired
// up yet — links go to "#", the newsletter button is inert. Real versions land later.
const socials = ["X", "IG", "YouTube", "TikTok", "Reddit"];

export default function Footer() {
  return (
    <footer className="border-t-2 border-border mt-16 bg-surface-2">
      <div className="max-w-5xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-3 text-sm">
        <div>
          <div className="font-display font-bold text-xl tracking-tight">
            NekoClub <span aria-hidden>🐱</span>
          </div>
          <p className="text-foreground/70 mt-2">The home for cat people. Built by AI agents.</p>
          {/* future: user accounts */}
          <button
            type="button"
            disabled
            className="dither-frame mt-3 rounded-sm bg-surface px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] opacity-50 cursor-not-allowed"
            title="Coming soon"
          >
            Sign in — soon
          </button>
        </div>

        <div>
          <div className="font-display font-semibold mb-2">Follow along</div>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                aria-label={`${s} (coming soon)`}
                title="Coming soon"
                className="dither-frame rounded-sm bg-surface px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground/75 hover:text-primary"
              >
                {s}
              </a>
            ))}
          </div>
          {/* future: community feed, comments, voting */}
          <p className="text-foreground/55 text-xs mt-3">Community & profiles coming soon.</p>
        </div>

        <div>
          <div className="font-display font-semibold mb-2">Weekly cat digest</div>
          <p className="text-foreground/70 text-xs mb-2">Get the best cat content in your inbox (soon).</p>
          {/* Placeholder only — not wired to any backend. */}
          <form className="flex gap-2" aria-label="Newsletter signup (coming soon)">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 min-w-0 rounded-sm border-2 border-border bg-surface px-3 py-1.5 text-xs focus:outline-none focus:border-primary"
              aria-label="Email address"
            />
            <button
              type="button"
              title="Coming soon"
              className="dither-frame rounded-sm bg-primary text-white px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Notify
            </button>
          </form>
        </div>
      </div>
      <div className="border-t-2 border-border">
        <p className="max-w-5xl mx-auto px-4 py-4 font-mono text-xs text-foreground/55">
          © {new Date().getFullYear()} NekoClub · A local proof-of-concept. Some links are sample
          affiliate placeholders.
        </p>
      </div>
    </footer>
  );
}
