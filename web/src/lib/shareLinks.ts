// Pure, server-safe share-intent URL builders. No SDKs, no widget scripts —
// just well-formed intent links the browser opens in a new tab. Own-site URLs
// get UTM-tagged per platform so shares show up in analytics; external URLs
// are never decorated.

export type ShareIntent = { platform: string; label: string; href: string };

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Resolve a (possibly relative) url to an absolute one and decide whether it
 * points at our own origin. Relative urls are always ours; absolute urls are
 * ours only when their origin matches NEXT_PUBLIC_SITE_URL.
 */
function resolve(url: string): { href: string; own: boolean } {
  const isAbsolute = /^[a-z][a-z0-9+.-]*:/i.test(url);
  try {
    if (isAbsolute) {
      return { href: url, own: new URL(url).origin === new URL(SITE_URL).origin };
    }
    return { href: new URL(url, SITE_URL).toString(), own: true };
  } catch {
    // Unparseable input — pass it through untouched, treat as external.
    return { href: url, own: false };
  }
}

/** Append share UTM params to own-site urls; leave external urls untouched. */
function withUtm(href: string, own: boolean, platform: string): string {
  if (!own) return href;
  try {
    const u = new URL(href);
    u.searchParams.set("utm_source", "nekoclub");
    u.searchParams.set("utm_medium", "share");
    u.searchParams.set("utm_campaign", platform);
    return u.toString();
  } catch {
    return href;
  }
}

/**
 * Build the share-intent links for a page/result. `media` (an image url)
 * additionally unlocks Pinterest. All values are encodeURIComponent-escaped.
 */
export function shareIntents(opts: {
  url: string;
  title: string;
  text?: string;
  media?: string;
}): ShareIntent[] {
  const { href, own } = resolve(opts.url);
  const text = opts.text ?? opts.title;
  // Per-platform target so each campaign is attributable.
  const target = (platform: string) => encodeURIComponent(withUtm(href, own, platform));

  const intents: ShareIntent[] = [
    {
      platform: "x",
      label: "X",
      href: `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${target("x")}`,
    },
    {
      platform: "reddit",
      label: "Reddit",
      href: `https://www.reddit.com/submit?url=${target("reddit")}&title=${encodeURIComponent(opts.title)}`,
    },
    {
      platform: "whatsapp",
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${text} ${withUtm(href, own, "whatsapp")}`)}`,
    },
    {
      platform: "telegram",
      label: "Telegram",
      href: `https://t.me/share/url?url=${target("telegram")}&text=${encodeURIComponent(text)}`,
    },
    {
      platform: "facebook",
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${target("facebook")}`,
    },
  ];

  if (opts.media) {
    intents.push({
      platform: "pinterest",
      label: "Pinterest",
      href: `https://www.pinterest.com/pin/create/button/?url=${target("pinterest")}&media=${encodeURIComponent(opts.media)}&description=${encodeURIComponent(text)}`,
    });
  }

  intents.push({
    platform: "email",
    label: "Email",
    href: `mailto:?subject=${encodeURIComponent(opts.title)}&body=${encodeURIComponent(`${text}\n\n${withUtm(href, own, "email")}`)}`,
  });

  return intents;
}
