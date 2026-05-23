import type { Metadata } from "next";
import Image from "next/image";
import { Open_Sans, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

// Runs before paint to set the theme class (no flash of the wrong theme).
const noFlashTheme = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

// Dithered design system fonts. Open Sans for body, Space Grotesk for display
// headings, IBM Plex Mono for code/labels. Weights cover the dithered spec
// (100-900 where the family supports it).
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the no-flash script below sets the theme class on
    // <html> before hydration, so its className legitimately differs from SSR.
    <html lang="en" suppressHydrationWarning>
      <body className={`${openSans.variable} ${spaceGrotesk.variable} ${plexMono.variable} antialiased min-h-screen flex flex-col`}>
        <script suppressHydrationWarning>{noFlashTheme}</script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(websiteLd).replace(/</g, "\\u003c")}
        </script>
        <header className="border-b-2 border-border sticky top-0 backdrop-blur bg-background/90 z-10">
          <nav className="max-w-5xl mx-auto flex items-center gap-4 px-4 h-14 overflow-x-auto">
            <a
              href="/"
              className="font-display font-bold text-xl shrink-0 text-foreground inline-flex items-center gap-2 tracking-tight"
            >
              <Image src="/cat-cursor.svg" alt="" width={24} height={24} aria-hidden priority />
              NekoClub
            </a>
            <div className="flex gap-1 text-sm">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-2 py-1 rounded font-medium opacity-75 hover:opacity-100 hover:bg-primary/10 hover:text-primary transition whitespace-nowrap"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <ThemeToggle />
          </nav>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8 w-full flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
