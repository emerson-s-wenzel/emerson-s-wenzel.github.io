/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { PAPERS } from "@/content/papers";
import { CardWatercolor, type ArtKind } from "@/components/WatercolorArt";

const BLOG_ARTS: ArtKind[] = ["bars", "strokes", "bleed"];
const TILTS = ["-0.5deg", "0.4deg", "-0.3deg", "0.5deg", "-0.4deg", "0.3deg", "-0.5deg"];

interface UnifiedCard {
  id?: string;
  kind: "paper" | "blog";
  badge: string;
  meta: string;
  title: string;
  summary: string;
  href: string;
  external: boolean;
  art: ArtKind;
  figure?: string;
  figureAlt?: string;
  tilt: string;
  sortDate: string;
}

export default function HomePage() {
  const posts = getAllPosts();

  const paperCards: UnifiedCard[] = PAPERS.map((p) => ({
    id: p.id,
    kind: "paper",
    badge: "Paper",
    meta: p.shortVenue,
    title: p.shortTitle,
    summary: p.cardSummary,
    href: p.links[0].url,
    external: true,
    art: p.art,
    figure: p.figure,
    figureAlt: p.figureAlt,
    tilt: p.tilt,
    sortDate: p.year === "2026" ? "2026-12-31" : `${p.year}-06-01`,
  }));

  const blogCards: UnifiedCard[] = posts.map((post, i) => ({
    kind: "blog",
    badge: "Blog post",
    meta: post.tags[0] || `${post.readingMinutes} min read`,
    title: post.title,
    summary: post.summary,
    href: `/posts/${post.slug}/`,
    external: false,
    art: post.art || BLOG_ARTS[i % BLOG_ARTS.length],
    tilt: TILTS[(i + 1) % TILTS.length],
    sortDate: post.date,
  }));

  // Interleave/sort newest first, keeping CIKM 2026 & latest blog posts right at the top
  const allCards = [...paperCards, ...blogCards].sort((a, b) =>
    a.sortDate < b.sortDate ? 1 : -1
  );

  return (
    <div>
      <section id="top" className="hero">
        <h1>
          Hi, I’m <em>Emerson.</em>
        </h1>
        <p>
          I’m a staff machine learning engineer at Meta, where I lead the Creator Relevance team on
          Threads, setting ranking strategy across content creation, creator distribution and
          creator safety. Before Meta, I did multi-agent RL research at NUS, and I’ve published in{" "}
          <em>Nature Sustainability</em> on using ML to evaluate EV charging infrastructure.
        </p>
        <p>
          These days I spend most of my free time studying post-training, American history and
          watercolors.
        </p>
        <p>I’m currently based out of NYC and always happy to chat or grab coffee.</p>
      </section>

      <section id="highlights" className="section-block">
        <h2 className="section-title">Professional Highlights</h2>
        <div className="highlight-row">
          <span className="highlight-num">01</span>
          <div className="highlight-body">
            <p className="highlight-lead">
              Introduced Conversations in Feed recommendations on Threads, published at CIKM 2026.{" "}
              <a href="#w-cikm" className="fn-ref">
                [1]
              </a>
            </p>
            <p className="highlight-sub">
              Increased app sessions by 7.21% and time spent by 5.44%.
            </p>
          </div>
        </div>
        <div className="highlight-row">
          <span className="highlight-num">02</span>
          <div className="highlight-body">
            <p className="highlight-lead">
              Researched multi-agent reinforcement learning for teams of up to 2,048 agents.{" "}
              <a href="#w-formic" className="fn-ref">
                [2]
              </a>
              <a href="#w-primal2" className="fn-ref">
                [3]
              </a>
            </p>
            <p className="highlight-sub">
              At NUS: foraging with implicit communication and lifelong pathfinding, plus rollout
              infrastructure that sped up training 10–30×.
            </p>
          </div>
        </div>
      </section>

      <section id="writing" className="section-block">
        <div className="writing-head">
          <h2 className="section-title">Writing</h2>
          <span className="script-note">papers &amp; blog posts</span>
        </div>
        <p className="writing-sub">
          Peer-reviewed research and longer notes on ranking, LLMs and multi-agent RL.
        </p>

        <div className="card-grid">
          {allCards.map((card, idx) => {
            const cardClass = card.kind === "paper" ? "wc-card paper-card" : "wc-card";
            const inner = (
              <>
                <div className="card-media">
                  <CardWatercolor kind={card.art} uid={`home_${idx}`} />
                  {card.figure && (
                    <div className="fig">
                      <img src={card.figure} alt={card.figureAlt || card.title} loading="lazy" />
                    </div>
                  )}
                </div>
                <div className="card-content">
                  <div className="card-badges">
                    <span className={card.kind === "paper" ? "pill-paper" : "pill-blog"}>
                      {card.badge}
                    </span>
                    <span className="card-meta">{card.meta}</span>
                  </div>
                  <span className="card-title">{card.title}</span>
                  <span className="card-desc">{card.summary}</span>
                </div>
              </>
            );

            if (card.external) {
              return (
                <a
                  key={card.title}
                  id={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cardClass}
                  style={{ transform: `rotate(${card.tilt})` }}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={card.title}
                id={card.id}
                href={card.href}
                className={cardClass}
                style={{ transform: `rotate(${card.tilt})` }}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
