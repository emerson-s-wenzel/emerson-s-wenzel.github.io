import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  readingMinutes: number;
  art?: "bubbles" | "bars" | "strokes" | "swarm" | "grid" | "bleed" | "map";
  draft?: boolean;
}

export interface PostFull extends PostMeta {
  html: string;
  headings: TocHeading[];
}

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split("\n");
  let inCode = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (m) {
      const text = m[2].replace(/[`*_~]/g, "").trim();
      headings.push({
        id: slugifyHeading(text),
        text,
        level: m[1].length,
      });
    }
  }
  return headings;
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "append",
      properties: { className: ["heading-anchor"], ariaLabel: "Link to section" },
      content: { type: "text", value: "#" },
    })
    .use(rehypeKatex)
    .use(rehypePrettyCode, {
      theme: {
        light: "github-light",
        dark: "github-dark-dimmed",
      },
      keepBackground: false,
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);

  return String(file);
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const posts: PostMeta[] = [];

  for (const fname of files) {
    const slug = fname.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(POSTS_DIR, fname), "utf-8");
    const { data, content } = matter(raw);
    if (data.draft === true && process.env.NODE_ENV === "production") continue;
    posts.push({
      slug,
      title: String(data.title || slug),
      date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "2026-01-01",
      summary: String(data.summary || ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingMinutes: estimateReadingMinutes(content),
      art: data.art ? String(data.art) as PostMeta["art"] : undefined,
      draft: Boolean(data.draft),
    });
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string): Promise<PostFull | null> {
  const fullPath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  const html = await renderMarkdown(content);
  return {
    slug,
    title: String(data.title || slug),
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "2026-01-01",
    summary: String(data.summary || ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: estimateReadingMinutes(content),
    draft: Boolean(data.draft),
    html,
    headings: extractHeadings(content),
  };
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return dt.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
