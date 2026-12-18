import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostsFilter } from "@/components/PostsFilter";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes and essays on ranking, post-training, LLMs, and multi-agent RL.",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div style={{ paddingBottom: 96 }}>
      <section className="page-intro">
        <h1>Blog</h1>
        <p>Longer notes on ranking, post-training, LLMs, and multi-agent RL.</p>
      </section>
      <PostsFilter posts={posts} />
    </div>
  );
}
