import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Script from "next/script";
import { Open_Sans, Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import SoundToggle from "@/components/SoundToggle";
import NavMenu from "@/components/NavMenu";
import FxCanvas from "@/components/fx/FxCanvas";
import EggProvider from "@/components/eggs/EggProvider";
import CursorFx from "@/components/fx/CursorFx";
import { Analytics } from "@vercel/analytics/next";
import SearchModalRoot from "@/components/SearchModalRoot";
import { ClerkProvider } from "@clerk/nextjs";
import { authEnabled } from "@/lib/authConfig";
import AuthChip from "@/components/AuthChip";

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

// Explicit viewport: device-width + themed browser chrome (magenta light /
// navy dark) so mobile UI matches the design tokens in globals.css.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1433" },
  ],
};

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
  icons: { apple: "/icon-180.png" },
  // Search Console ownership proof — env-gated, renders nothing until the owner
  // sets GOOGLE_SITE_VERIFICATION in Vercel (see docs/owner-actions.md).
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};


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
  const tree = (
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
          <nav className="max-w-5xl mx-auto flex items-center gap-3 h-16 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]" aria-label="Site">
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

            {/* NavMenu: desktop dropdowns + mobile hamburger (Client Component).
                Dispatches "neko:open-search" window event internally to trigger
                the lazy-loaded SearchModal. */}
            <NavMenu />

            <div className="ml-auto flex items-center gap-1.5 shrink-0">
              {/* Renders null until the owner enables Clerk (lib/authConfig.ts). */}
              <AuthChip />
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
        <SearchModalRoot />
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

  // Dormant auth: with no Clerk key set (the default), return the tree exactly
  // as it always was — ClerkProvider is never rendered, so it never initializes.
  return authEnabled ? <ClerkProvider>{tree}</ClerkProvider> : tree;
}
