export type SocialLink = {
  platform: string;
  label: string;
  href: string | null;
};

// All hrefs are null until social accounts are created.
// Owner action: create X + Reddit + Instagram accounts first, then fill in the
// href values here. The Footer renders only non-null entries, so this list is
// safe to deploy as-is — no dead "#" links.
export const SOCIALS: SocialLink[] = [
  { platform: "X", label: "X", href: null },
  { platform: "Instagram", label: "IG", href: null },
  { platform: "YouTube", label: "YouTube", href: null },
  { platform: "TikTok", label: "TikTok", href: null },
  { platform: "Reddit", label: "Reddit", href: null },
];
