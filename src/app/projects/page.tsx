import type { Metadata } from "next";
import { PROJECTS } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected ML systems, post-training studies, and research tooling.",
};

export default function ProjectsPage() {
  return (
    <div>
      <section className="hero" style={{ marginBottom: 28 }}>
        <h1>Projects</h1>
        <p>Selected machine learning experiments, post-training studies, and research tools.</p>
      </section>

      <div className="project-grid">
        {PROJECTS.map((proj) => (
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
            {proj.links && proj.links.length > 0 && (
              <div className="project-links">
                {proj.links.map((lnk) => (
                  <a key={lnk.url} href={lnk.url} target="_blank" rel="noreferrer">
                    {lnk.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
