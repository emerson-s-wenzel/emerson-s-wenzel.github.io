/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { PAPERS } from "@/content/papers";
import { CardWatercolor } from "@/components/WatercolorArt";

export const metadata: Metadata = {
  title: "Papers",
  description: "Published research papers by Emerson Wenzel.",
};

function renderAuthors(authors: string[]) {
  return authors.map((name, idx) => {
    const isMe = name === "Emerson Wenzel";
    return (
      <span key={name}>
        {idx > 0 && ", "}
        {isMe ? <strong className="author-self">{name}</strong> : name}
      </span>
    );
  });
}

export default function PapersPage() {
  return (
    <div>
      <section className="page-intro">
        <h1>Papers</h1>
        <p>
          Peer-reviewed research in social feed ranking, multi-agent reinforcement learning, and
          applied NLP for sustainable infrastructure.
        </p>
      </section>

      <div className="paper-feed">
        {PAPERS.map((paper, idx) => (
          <article key={paper.id} id={paper.id} className="paper-row">
            <a
              href={paper.links[0].url}
              target="_blank"
              rel="noreferrer"
              className="paper-thumb paper-card"
              style={{ transform: `rotate(${paper.tilt})`, display: "block" }}
            >
              <div className="card-media">
                <CardWatercolor kind={paper.art} uid={`pap_${idx}`} />
                {paper.figure && (
                  <div className="fig">
                    <img src={paper.figure} alt={paper.figureAlt || paper.title} loading="lazy" />
                  </div>
                )}
              </div>
            </a>
            <div>
              <div className="card-badges">
                <span className="pill-paper">Paper</span>
                <span className="card-meta">{paper.venue}</span>
              </div>
              <h2 className="paper-title">
                <a href={paper.links[0].url} target="_blank" rel="noreferrer">
                  {paper.title}
                </a>
              </h2>
              <div className="paper-authors">{renderAuthors(paper.authors)}</div>
              <p className="paper-summary">{paper.summary}</p>
              <div className="paper-links">
                {paper.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="paper-pill"
                  >
                    {lnk.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
