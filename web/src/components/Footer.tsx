// Placeholders for future social, newsletter, and accounts. Nothing here is wired
// up yet — links go to "#", the newsletter button is inert. Real versions land later.
const socials = ["X", "IG", "YouTube", "TikTok", "Reddit"];

export default function Footer() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="max-w-5xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-3 text-sm">
        <div>
          <div className="font-bold text-lg">
            NekoClub <span aria-hidden>🐱</span>
          </div>
          <p className="opacity-60 mt-2">The home for cat people. Built by AI agents.</p>
          {/* future: user accounts */}
          <button
            type="button"
            disabled
            className="mt-3 rounded-full border border-border px-3 py-1.5 text-xs opacity-50 cursor-not-allowed"
            title="Coming soon"
          >
            Sign in — coming soon
          </button>
        </div>

        <div>
          <div className="font-semibold mb-2">Follow along</div>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => (
              <a
                key={s}
                href="#"
                aria-label={`${s} (coming soon)`}
                title="Coming soon"
                className="rounded-full border border-border px-3 py-1.5 text-xs opacity-70 hover:opacity-100 hover:border-accent transition"
              >
                {s}
              </a>
            ))}
          </div>
          {/* future: community feed, comments, voting */}
          <p className="opacity-40 text-xs mt-3">Community & profiles coming soon.</p>
        </div>

        <div>
          <div className="font-semibold mb-2">Weekly cat digest</div>
          <p className="opacity-60 text-xs mb-2">Get the best cat content in your inbox (soon).</p>
          {/* Placeholder only — not wired to any backend. */}
          <form className="flex gap-2" aria-label="Newsletter signup (coming soon)">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 min-w-0 rounded-full border border-border bg-surface px-3 py-1.5 text-xs"
              aria-label="Email address"
            />
            <button
              type="button"
              title="Coming soon"
              className="rounded-full bg-accent text-white px-3 py-1.5 text-xs font-semibold opacity-90"
            >
              Notify me
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="max-w-5xl mx-auto px-4 py-4 text-xs opacity-50">
          © {new Date().getFullYear()} NekoClub · A local proof-of-concept. Some links are sample
          affiliate placeholders.
        </p>
      </div>
    </footer>
  );
}
