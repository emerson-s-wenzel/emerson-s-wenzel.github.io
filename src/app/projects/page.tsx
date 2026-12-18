import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected ML systems, post-training studies, and research tooling.",
};

export default function ProjectsPage() {
  return (
    <div style={{ paddingBottom: 96 }}>
      <section className="page-intro">
        <h1>Projects</h1>
        <p>Selected machine learning experiments, post-training studies, and research tools.</p>
      </section>

      <div className="post-list">
        {PROJECTS.map((proj) => (
          <article key={proj.name} className="post-item">
            <div className="post-meta">
              <span>{proj.year}</span>
            </div>
            <h2 className="post-title">{proj.name}</h2>
            <p className="post-summary">{proj.description}</p>
            <div className="tag-row" style={{ marginBottom: proj.links?.length ? 12 : 0 }}>
              {proj.tags.map((t) => (
                <span key={t} className="tag">
                  #{t}
                </span>
              ))}
            </div>
            {proj.links && proj.links.length > 0 && (
              <div className="paper-links">
                {proj.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="paper-pill"
                  >
                    {lnk.label} ↗
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
