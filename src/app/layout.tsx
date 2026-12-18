import type { Metadata } from "next";
import Link from "next/link";
import "katex/dist/katex.min.css";
import "./globals.css";
import { BackgroundWashes } from "@/components/WatercolorArt";
import { RESUME_URL } from "@/content/papers";

export const metadata: Metadata = {
  title: {
    default: "Emerson Wenzel — Staff ML Engineer",
    template: "%s · Emerson Wenzel",
  },
  description:
    "Staff machine learning engineer at Meta (Threads). Research and writing on ranking, post-training, LLMs, and multi-agent RL.",
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..500;1,6..72,400&display=swap"
        />
      </head>
      <body>
        <div className="page-shell">
          <BackgroundWashes />
          <div className="shell-inner">
            <header className="site-header">
              <Link href="/" className="site-brand">
                emerson wenzel
              </Link>
              <nav aria-label="Main" className="nav">
                <Link href="/#writing">writing</Link>
                <Link href="/posts/">blog</Link>
                <Link href="/papers/">papers</Link>
                <a href={RESUME_URL} target="_blank" rel="noreferrer">
                  résumé
                </a>
              </nav>
            </header>

            <main>{children}</main>

            <footer className="site-footer">
              <nav aria-label="Elsewhere" className="footer-nav">
                <a href="mailto:emersonwenzel@gmail.com">email</a>
                <a href="https://github.com/emerson-s-wenzel" target="_blank" rel="noreferrer">
                  github
                </a>
                <a href="https://orcid.org/0000-0003-3599-2751" target="_blank" rel="noreferrer">
                  orcid
                </a>
                <a href="https://openalex.org/A5056312059" target="_blank" rel="noreferrer">
                  openalex
                </a>
                <a href="/rss.xml">rss</a>
              </nav>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
