import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostsFilter } from "@/components/PostsFilter";

export const metadata: Metadata = {
  title: "Blog",
  description: "Essays, paper notes, and ML engineering writeups.",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div>
      <section className="hero" style={{ marginBottom: 28 }}>
        <h1>Blog</h1>
        <p>Technical notes, research writeups, and ML engineering experiments.</p>
      </section>
      <PostsFilter posts={posts} />
    </div>
  );
}
