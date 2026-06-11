import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { Open_Sans, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import SoundToggle from "@/components/SoundToggle";
import FxCanvas from "@/components/fx/FxCanvas";
import EggProvider from "@/components/eggs/EggProvider";
import CursorFx from "@/components/fx/CursorFx";
import { Analytics } from "@vercel/analytics/next";

// Runs before paint to set the theme class and the persisted site mode
// (cat/sleepy — see lib/mode.ts) — no flash of the wrong theme or mode.
const noFlashTheme = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');var m=localStorage.getItem('neko-mode');if(m==='cat'||m==='sleepy')document.documentElement.dataset.mode=m;}catch(e){}})();`;

// Sticker design system fonts. Open Sans for body, Bricolage Grotesque for the
// oversized display headings, IBM Plex Mono for code/labels & chips.
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Same env var drives metadataBase, sitemap, robots, and the JSON-LD url.
// Set NEXT_PUBLIC_SITE_URL in Vercel (or .env) to the canonical site origin.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NekoClub 🐱 — the home for cat people",
    template: "%s · NekoClub",
  },
  description:
    "An AI-curated cat feed, worldwide cat news, recreated Japanese cat stories, a daily word game, quizzes, legends, cat sounds, and a breed picker.",
  keywords: ["cats", "cat news", "cat breeds", "cat quiz", "cat facts", "kittens"],
  openGraph: {
    title: "NekoClub 🐱 — the home for cat people",
    description:
      "AI-curated cat content: feed, news, Japan corner, games, legends, sounds, and a breed picker.",
    siteName: "NekoClub",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "NekoClub 🐱", description: "The home for cat people." },
};

// Nav order is curated for discoverability: core feed pages first, then the
// three "menu" entries the owner wants prominent (Games / Quiz / Brands),
// then discovery + content. Keep the prominent items near the front.
const navLinks = [
  { href: "/", label: "Photos" },
  { href: "/videos", label: "Videos" },
  { href: "/news", label: "News" },
  { href: "/japan", label: "Japan" },
  // Top-bar menus (prominent, owner-requested)
  { href: "/games", label: "Games ▸" },
  { href: "/quiz", label: "Quiz" },
  { href: "/brands", label: "Brands" },
  { href: "/gear", label: "Gear 🛍" },
  // Discovery
  { href: "/random", label: "Random 🎲" },
  { href: "/breeds", label: "Breeds" },
  { href: "/culture", label: "Culture ▸" },
  { href: "/tools", label: "Tools ▸" },
  // Content & tools
  { href: "/names", label: "Names" },
  { href: "/plants", label: "Plants" },
  { href: "/coats", label: "Coats" },
  { href: "/zodiac", label: "Zodiac" },
  { href: "/cat-years", label: "Cat Years" },
  { href: "/can-cats-eat", label: "Can Eat?" },
  { href: "/body-language", label: "Body Talk" },
  { href: "/legends", label: "Legends" },
  { href: "/sounds", label: "Sounds" },
  { href: "/links", label: "Links" },
];

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NekoClub",
  url: SITE_URL,
  description: "The home for cat people — AI-curated cat content.",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NekoClub",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the no-flash script below sets the theme class on
    // <html> before hydration, so its className legitimately differs from SSR.
    <html lang="en" suppressHydrationWarning>
      <body className={`${openSans.variable} ${bricolage.variable} ${plexMono.variable} antialiased min-h-screen flex flex-col`}>
        <script suppressHydrationWarning>{noFlashTheme}</script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(websiteLd).replace(/</g, "\\u003c")}
        </script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(organizationLd).replace(/</g, "\\u003c")}
        </script>
        <header className="sticky top-0 z-10 bg-surface border-b-[3px] border-border">
          <nav className="max-w-5xl mx-auto flex items-center gap-4 px-4 h-16 overflow-x-auto">
            <a
              href="/"
              id="neko-logo"
              className="font-display font-extrabold text-2xl shrink-0 text-foreground inline-flex items-center gap-2 tracking-tight"
            >
              <Image src="/cat-cursor.svg" alt="" width={28} height={28} aria-hidden priority />
              NekoClub
              {/* Caturday confetti lives on this span (html.caturday CSS). */}
              <span className="caturday-party" aria-hidden />
            </a>
            <div className="flex items-center gap-1.5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  data-magnetic
                  className="sticker-chip sticker-chip--int whitespace-nowrap text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-1.5 shrink-0">
              <SoundToggle />
              <ThemeToggle />
            </div>
          </nav>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8 w-full flex-1">{children}</main>
        <Footer />
        {/* Site-wide interactive layer: shared particle canvas + egg engine
            (toasts, modes, mascot). Client islands — layout stays a Server
            Component. */}
        <FxCanvas />
        <EggProvider />
        <CursorFx />
        {/* Cookieless privacy-friendly analytics — enable in Vercel dashboard */}
        <Analytics />
        {/* Skimlinks sub-affiliate backstop — loads only when env var is set */}
        {process.env.NEXT_PUBLIC_SKIMLINKS_ID && (
          <Script
            src={`https://s.skimresources.com/js/${process.env.NEXT_PUBLIC_SKIMLINKS_ID}.skimlinks.js`}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
