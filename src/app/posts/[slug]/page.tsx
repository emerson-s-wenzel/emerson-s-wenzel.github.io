import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const idx = allPosts.findIndex((p) => p.slug === slug);
  const newer = idx > 0 ? allPosts[idx - 1] : null;
  const older = idx >= 0 && idx < allPosts.length - 1 ? allPosts[idx + 1] : null;

  return (
    <article className="article-wrap">
      <header className="article-header">
        <div className="card-badges">
          <span className="pill-blog">Blog post</span>
          <span className="card-meta">
            {formatDate(post.date)} · {post.readingMinutes} min read
          </span>
        </div>
        <h1>{post.title}</h1>
        {post.summary && (
          <p style={{ color: "var(--text-muted)", fontSize: 19, marginBottom: 14 }}>
            {post.summary}
          </p>
        )}
        {post.tags.length > 0 && (
          <div className="tag-row">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {post.headings.length >= 2 && (
        <nav className="toc-box" aria-label="Table of contents">
          <div className="toc-title">Contents</div>
          <ul>
            {post.headings.map((h) => (
              <li key={h.id} className={`lvl-${h.level}`}>
                <a href={`#${h.id}`}>{h.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      {(newer || older) && (
        <nav className="post-nav" aria-label="Adjacent posts">
          <div>
            {older && (
              <Link href={`/posts/${older.slug}/`}>
                <div className="dir">← Older</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>{older.title}</div>
              </Link>
            )}
          </div>
          <div>
            {newer && (
              <Link href={`/posts/${newer.slug}/`} style={{ textAlign: "right" }}>
                <div className="dir">Newer →</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>{newer.title}</div>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
