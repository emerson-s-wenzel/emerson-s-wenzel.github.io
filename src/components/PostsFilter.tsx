"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return dt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function PostsFilter({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      for (const t of p.tags) {
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (activeTag && !p.tags.includes(activeTag)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, activeTag]);

  return (
    <div>
      <input
        type="text"
        className="search-input"
        placeholder="Filter posts by title, summary, or tag..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {allTags.length > 0 && (
        <div className="tag-row" style={{ marginBottom: 28 }}>
          <button
            type="button"
            className={`tag tag-btn ${activeTag === null ? "active" : ""}`}
            onClick={() => setActiveTag(null)}
          >
            all ({posts.length})
          </button>
          {allTags.map(([tag, count]) => (
            <button
              key={tag}
              type="button"
              className={`tag tag-btn ${activeTag === tag ? "active" : ""}`}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            >
              #{tag} ({count})
            </button>
          ))}
        </div>
      )}

      <div className="post-list">
        {filtered.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No posts match your filter.</p>
        ) : (
          filtered.map((post) => (
            <article key={post.slug} className="post-item">
              <div className="post-meta">
                <span>{fmtDate(post.date)}</span>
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
          ))
        )}
      </div>
    </div>
  );
}
