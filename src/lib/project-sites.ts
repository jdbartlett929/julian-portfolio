import type { Project } from "./projects";

export const projectSiteRoot = "https://jdbartlett929.github.io";

export function projectSiteSlug(project: Project) {
  if (project.slug) return project.slug;
  return new URL(project.github).pathname.split("/").filter(Boolean).at(-1)!.toLowerCase();
}

export function projectSite(project: Project) {
  return `${projectSiteRoot}/${projectSiteSlug(project)}/`;
}

export function directDemo(project: Project) {
  return project.live === projectSite(project);
}
