import type { Metadata } from "next";
import { PAPERS } from "@/content/papers";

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
      <section className="hero" style={{ marginBottom: 34 }}>
        <h1>Papers</h1>
        <p>
          Peer-reviewed publications in multi-agent reinforcement learning, robotics, and applied
          NLP for sustainable infrastructure.
        </p>
        <div className="hero-links">
          <a href="https://orcid.org/0000-0003-3599-2751" target="_blank" rel="noreferrer">
            ORCID ↗
          </a>
          <a href="https://openalex.org/A5056312059" target="_blank" rel="noreferrer">
            OpenAlex ↗
          </a>
        </div>
      </section>

      <div className="paper-feed">
        {PAPERS.map((paper) => (
          <article key={paper.title} className="paper-row">
            <div className="paper-kicker">
              <span className="paper-cat">{paper.category}</span>
              <span className="paper-dot">·</span>
              <span>{paper.date}</span>
              <span className="paper-dot">·</span>
              <span className="paper-venue">{paper.venue}</span>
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
                <a key={lnk.url} href={lnk.url} target="_blank" rel="noreferrer" className="paper-pill">
                  {lnk.label} ↗
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
