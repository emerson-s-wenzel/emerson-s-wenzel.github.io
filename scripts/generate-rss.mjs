import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://emerson-s-wenzel.github.io";
const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const PUBLIC_DIR = path.join(process.cwd(), "public");

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

const posts = [];
if (fs.existsSync(POSTS_DIR)) {
  for (const fname of fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"))) {
    const slug = fname.replace(/\.md$/, "");
    const { data } = matter(fs.readFileSync(path.join(POSTS_DIR, fname), "utf-8"));
    if (data.draft === true) continue;
    posts.push({
      slug,
      title: String(data.title || slug),
      date: data.date ? new Date(data.date).toUTCString() : new Date().toUTCString(),
      iso: data.date ? new Date(data.date).toISOString().slice(0, 10) : "2026-01-01",
      summary: String(data.summary || ""),
    });
  }
}
posts.sort((a, b) => (a.iso < b.iso ? 1 : -1));

const itemsXml = posts
  .map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${SITE_URL}/posts/${p.slug}/</link>
      <guid>${SITE_URL}/posts/${p.slug}/</guid>
      <pubDate>${p.date}</pubDate>
      <description>${escapeXml(p.summary)}</description>
    </item>`
  )
  .join("\n");

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Emerson Wenzel</title>
    <link>${SITE_URL}</link>
    <description>Notes, experiments, and essays on machine learning, post-training, RL, and agents.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(PUBLIC_DIR, "rss.xml"), rss, "utf-8");
fs.writeFileSync(path.join(PUBLIC_DIR, ".nojekyll"), "", "utf-8");
console.log(`Generated public/rss.xml (${posts.length} posts)`);
