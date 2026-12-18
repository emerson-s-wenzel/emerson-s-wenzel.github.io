import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/posts";
import { PROJECTS } from "@/content/projects";
import { PAPERS } from "@/content/papers";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div>
      <section className="hero">
        <h1>Emerson Wenzel</h1>
        <p>
          Machine learning engineer writing about LLM post-training, reinforcement learning,
          computer-use agents, and empirical experiments.
        </p>
        <div className="hero-links">
          <Link href="/posts/">All Posts →</Link>
          <Link href="/papers/">Papers →</Link>
          <Link href="/projects/">Projects →</Link>
          <a href="https://github.com/emerson-s-wenzel" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="/rss.xml">RSS</a>
        </div>
      </section>

      <section style={{ marginBottom: 48 }}>
        <div className="section-heading">
          <span>Recent Posts</span>
          <Link href="/posts/" style={{ fontSize: 13, textTransform: "none", letterSpacing: 0 }}>
            View all ({posts.length})
          </Link>
        </div>

        <div className="post-list">
          {posts.slice(0, 8).map((post) => (
            <article key={post.slug} className="post-item">
              <div className="post-meta">
                <span>{formatDate(post.date)}</span>
                <span>·</span>
                <span>{post.readingMinutes} min read</span>
              </div>
              <h2 className="post-title">
                <Link href={`/posts/${post.slug}/`}>{post.title}</Link>
              </h2>
              {post.summary && <p className="post-summary">{post.summary}</p>}
              {post.tags.length > 0 && (
                <div className="tag-row">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 48 }}>
        <div className="section-heading">
          <span>Publications</span>
          <Link href="/papers/" style={{ fontSize: 13, textTransform: "none", letterSpacing: 0 }}>
            All papers ({PAPERS.length})
          </Link>
        </div>
        <div className="paper-feed">
          {PAPERS.map((paper) => (
            <article key={paper.title} className="paper-row paper-row-compact">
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
              <div className="paper-authors">
                {paper.authors.map((name, idx) => (
                  <span key={name}>
                    {idx > 0 && ", "}
                    {name === "Emerson Wenzel" ? <strong className="author-self">{name}</strong> : name}
                  </span>
                ))}
              </div>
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
      </section>

      <section>
        <div className="section-heading">
          <span>Selected Projects</span>
          <Link href="/projects/" style={{ fontSize: 13, textTransform: "none", letterSpacing: 0 }}>
            All projects
          </Link>
        </div>
        <div className="project-grid">
          {PROJECTS.slice(0, 3).map((proj) => (
            <div key={proj.name} className="project-card">
              <div className="project-top">
                <h2>{proj.name}</h2>
                <span className="project-year">{proj.year}</span>
              </div>
              <p>{proj.description}</p>
              <div className="tag-row">
                {proj.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
