import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { renderMarkdown } from "@/lib/posts";

export const metadata: Metadata = {
  title: "About",
  description: "About Emerson Wenzel.",
};

export default async function AboutPage() {
  const aboutPath = path.join(process.cwd(), "content", "about.md");
  const raw = fs.existsSync(aboutPath) ? fs.readFileSync(aboutPath, "utf-8") : "";
  const html = await renderMarkdown(raw);

  return (
    <div style={{ paddingBottom: 96, maxWidth: 720 }}>
      <section className="page-intro">
        <h1>About</h1>
      </section>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
