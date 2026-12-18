import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/posts";
import { PROJECTS } from "@/content/projects";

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
