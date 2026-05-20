import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NekoClub 🐱",
  description: "An agent-curated cat feed, a recreated Japanese cat post, and a daily cat word game.",
};

const navLinks = [
  { href: "/", label: "Living Feed" },
  { href: "/news", label: "News" },
  { href: "/japan", label: "Japan Corner" },
  { href: "/catdle", label: "Catdle" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <header className="border-b border-black/10 dark:border-white/15 sticky top-0 backdrop-blur bg-background/80 z-10">
          <nav className="max-w-5xl mx-auto flex items-center gap-6 px-4 h-14">
            <a href="/" className="font-bold text-lg">
              NekoClub <span aria-hidden>🐱</span>
            </a>
            <div className="flex gap-4 text-sm">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="opacity-70 hover:opacity-100 transition">
                  {l.label}
                </a>
              ))}
            </div>
          </nav>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
