import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

// Runs before paint to set the theme class (no flash of the wrong theme).
const noFlashTheme = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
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

const navLinks = [
  { href: "/", label: "Photos" },
  { href: "/videos", label: "Videos" },
  { href: "/news", label: "News" },
  { href: "/japan", label: "Japan" },
  { href: "/breeds", label: "Breeds" },
  { href: "/culture", label: "Culture ▸" },
  { href: "/tools", label: "Tools ▸" },
  { href: "/names", label: "Names" },
  { href: "/plants", label: "Plants" },
  { href: "/coats", label: "Coats" },
  { href: "/zodiac", label: "Zodiac" },
  { href: "/can-cats-eat", label: "Can Eat?" },
  { href: "/body-language", label: "Body Talk" },
  { href: "/legends", label: "Legends" },
  { href: "/sounds", label: "Sounds" },
  { href: "/quiz", label: "Quiz" },
  { href: "/catdle", label: "Catdle" },
  { href: "/brands", label: "Brands" },
  { href: "/links", label: "Links" },
];

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NekoClub",
  url: "http://localhost:3000",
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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <script suppressHydrationWarning>{noFlashTheme}</script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify(websiteLd).replace(/</g, "\\u003c")}
        </script>
        <header className="border-b border-border sticky top-0 backdrop-blur bg-background/85 z-10">
          <nav className="max-w-5xl mx-auto flex items-center gap-4 px-4 h-14 overflow-x-auto">
            <a href="/" className="font-extrabold text-lg shrink-0 text-accent inline-flex items-center gap-1.5">
              NekoClub
              <Image src="/cat-cursor.svg" alt="" width={22} height={22} aria-hidden priority />
            </a>
            <div className="flex gap-3 text-sm">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="opacity-70 hover:opacity-100 hover:text-accent transition whitespace-nowrap"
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
