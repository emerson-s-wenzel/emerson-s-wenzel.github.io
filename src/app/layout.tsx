import type { Metadata } from "next";
import Link from "next/link";
import { JetBrains_Mono, Newsreader, Source_Sans_3 } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Emerson Wenzel",
    template: "%s · Emerson Wenzel",
  },
  description: "Notes, experiments, and essays on machine learning, post-training, RL, and agents.",
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved || 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="site-brand">
              Emerson Wenzel
            </Link>
            <nav className="nav">
              <Link href="/posts/">Blog</Link>
              <Link href="/papers/">Papers</Link>
              <Link href="/projects/">Projects</Link>
              <Link href="/about/">About</Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        <main>
          <div className="container">{children}</div>
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <span>© {new Date().getFullYear()} Emerson Wenzel</span>
            <div style={{ display: "flex", gap: 16 }}>
              <a href="https://github.com/emerson-s-wenzel" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="/rss.xml">RSS</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
