import type { Metadata } from "next";
import Link from "next/link";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ThemeToggle } from "@/components/ThemeToggle";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..600&family=Source+Sans+3:wght@400;500;600;700&display=swap"
        />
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
