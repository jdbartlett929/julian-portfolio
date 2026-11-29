"use client";
import { useState } from "react";
import { projects } from "@/lib/projects";
import { categoryFor } from "@/lib/project-details";
import ProjectCard from "./ProjectCard";
const categories = ["All", "Backend", "Systems", "Data", "AI / ML", "Web apps"];
export default function ProjectArchive() {
  const [open, setOpen] = useState(false),
    [category, setCategory] = useState("All"),
    [query, setQuery] = useState("");
  const results = projects.filter(
    (p) =>
      (category === "All" || categoryFor(p) === category) &&
      `${p.title} ${p.description} ${p.tech.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <section className="archive" id="all-projects" aria-label="All projects">
      <button
        className="archive-toggle"
        aria-expanded={open}
        aria-controls="project-archive"
        onClick={() => setOpen(!open)}
      >
        <span>There’s more in the workshop.</span>
        <strong>
          {open
            ? "Close collection −"
            : `Explore all ${projects.length} projects +`}
        </strong>
      </button>
      {open && (
        <div id="project-archive">
          <div className="archive-tools">
            <div className="filters" aria-label="Filter projects">
              {categories.map((c) => (
                <button
                  key={c}
                  aria-pressed={c === category}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="search-label">
              <span className="sr-only">Search projects</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects or technologies…"
                type="search"
              />
            </label>
          </div>
          <p className="muted small" aria-live="polite">
            {results.length} {results.length === 1 ? "project" : "projects"}
          </p>
          <div className="project-grid">
            {results.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
          {!results.length && (
            <p className="empty-state">
              No matching projects. Try another technology or category.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
