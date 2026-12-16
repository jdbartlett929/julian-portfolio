import Image from "next/image";
import Link from "next/link";
import { type Project } from "@/lib/projects";
import { studyFor, categoryFor } from "@/lib/project-details";
import { directDemo, projectSite } from "@/lib/project-sites";
export default function ProjectCard({
  project,
  lead = false,
}: {
  project: Project;
  lead?: boolean;
}) {
  const study = studyFor(project);
  return (
    <article className={`project-card ${lead ? "project-lead" : ""}`}>
      <a
        href={
          study ? `/projects/${study.slug}` : projectSite(project)
        }
        className="project-preview"
        aria-label={`Explore ${project.title}`}
      >
        {project.image && (
          <Image
            src={project.image}
            alt={`${project.title} application preview`}
            fill
            sizes="(min-width: 900px) 560px, 100vw"
            className="project-image"
          />
        )}
        <span className="preview-corner">↗</span>
      </a>
      <div className="project-content">
        <p className="eyebrow">{study?.label || categoryFor(project)}</p>
        <h3>
          {project.title
            .replace(" — Distributed Job Queue", "")
            .replace(" — Cloud Log & Analytics", "")
            .replace(" — Cloud File Storage", "")
            .replace(" / Hobby Operating System", "")}
        </h3>
        <p className="project-description">{project.description}</p>
        {study && <p className="project-result">↳ {study.result}</p>}
        <ul className="tech-list" aria-label="Technologies">
          {project.tech.slice(0, 5).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-links">
          {study && <Link href={`/projects/${study.slug}`}>Case study ↗</Link>}
          <a href={projectSite(project)} target="_blank" rel="noreferrer">
            {directDemo(project) ? "Live demo ↗" : "Project site ↗"}
          </a>
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </article>
  );
}
