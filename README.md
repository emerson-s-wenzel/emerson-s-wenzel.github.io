# emerson-s-wenzel.github.io

Personal ML research blog and projects site built with **Next.js** (static export), **Markdown**, **KaTeX math**, **Shiki dual-theme code highlighting**, and **GitHub Pages**.

## Local Development

```bash
npm run dev
# -> http://localhost:3000
```

## Write & Publish a New Blog Post

1. Add a Markdown file in `content/posts/my-post-slug.md`:

```markdown
---
title: "My Post Title"
date: "2026-12-18"
summary: "One-sentence summary shown on the homepage and RSS feed."
tags:
  - post-training
  - agents
---

Your Markdown content with inline math $E = mc^2$, display math `$$...$$`, and fenced code blocks.
```

2. Commit and push to `main`:

```bash
git add content/posts/my-post-slug.md
git commit -m "post: my post title"
git push
```

GitHub Actions automatically builds `out/` and deploys to `https://emerson-s-wenzel.github.io`.

## Editing Site Info

- **Projects:** `src/content/projects.ts`
- **About page:** `content/about.md`
- **Custom domain (optional):** Add a `public/CNAME` file containing your domain (e.g. `emersonwenzel.com`) and point your DNS records to GitHub Pages.
