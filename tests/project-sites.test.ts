import test from "node:test";
import assert from "node:assert/strict";
import { projects } from "../src/lib/projects.ts";
import { directDemo, projectSite } from "../src/lib/project-sites.ts";

test("every portfolio project has a unique GitHub Pages destination", () => {
  const urls = projects.map(projectSite);
  assert.equal(new Set(urls).size, projects.length);
  assert.ok(urls.every((url) => new URL(url).hostname === "jdbartlett929.github.io"));
  assert.ok(projects.filter((project) => project.live).every(directDemo));
});
