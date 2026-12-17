import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import BaxAI from "@/components/BaxAI";
import { featured } from "@/lib/project-details";
import { directDemo, projectSite, projectSiteRoot, projectSiteSlug } from "@/lib/project-sites";
export function generateStaticParams() {
  return featured.map(({ study }) => ({ slug: study.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = featured.find((x) => x.study.slug === slug);
  return {
    title: item?.project.title || "Project",
    description: item?.project.description,
    icons: item ? { icon: item.project.icon ?? `${projectSiteRoot}/icons/${projectSiteSlug(item.project)}.png` } : undefined,
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = featured.find((x) => x.study.slug === slug);
  if (!item) notFound();
  const { project, study } = item;
  return (
    <>
      <Navbar />
      <main className="case-page wrap" id="main-content">
        <Link href="/#projects" className="back-link">
          ← Selected work
        </Link>
        <p className="eyebrow">{study.label}</p>
        <h1>{project.title}</h1>
        <p className="case-intro">{project.description}</p>
        <div className="case-links">
          <a
            className="button button-primary"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore source ↗
          </a>
          <a
            className="button button-outline"
            href={projectSite(project)}
            target="_blank"
            rel="noreferrer"
          >
            {directDemo(project) ? "Open live demo ↗" : "Open project site ↗"}
          </a>
        </div>
        <div className="case-facts">
          <div>
            <span>ROLE</span>
            <strong>Personal project / developer</strong>
          </div>
          <div>
            <span>FOCUS</span>
            <strong>{study.category}</strong>
          </div>
          <div>
            <span>RESULT</span>
            <strong>{study.result}</strong>
          </div>
        </div>
        {project.image && (
          <div className="case-preview">
            <Image
              src={project.image}
              alt={`${project.title} project interface`}
              width={1520}
              height={900}
              priority
              sizes="(min-width: 1200px) 1152px, 100vw"
            />
          </div>
        )}
        {slug === "touchline-lab" && (
          <p className="small muted">
            Match footage by <a href="https://www.youtube.com/watch?v=8GQVERPppJ4">BZFilms</a>
            {" · "}<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
            {" · "}Trimmed, muted and resized with tracking overlays.
          </p>
        )}
        {slug === "gesture-desk" && (
          <p className="small muted">
            <a href="https://commons.wikimedia.org/wiki/File:Alphabets_-_Ghanaian_Sign_Language.webm">
              Ghanaian Sign Language footage by Uprising Man
            </a> · CC0
          </p>
        )}
        <div className="case-sections">
          <section>
            <p className="eyebrow">01 / THE PROBLEM</p>
            <h2>What I set out to solve.</h2>
            <p>{study.problem}</p>
          </section>
          <section>
            <p className="eyebrow">02 / THE APPROACH</p>
            <h2>How the pieces fit.</h2>
            <ol className="architecture-flow">
              {study.flow.map((step, i) => (
                <li key={step}>
                  <span>0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            {study.approach.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
          <section>
            <p className="eyebrow">03 / THE HARD PART</p>
            <h2>The decision underneath.</h2>
            <p>{study.challenge}</p>
          </section>
          <section>
            <p className="eyebrow">04 / THE EVIDENCE</p>
            <h2>What works. What’s next.</h2>
            <p>{study.outcome}</p>
            <ul className="tech-list">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        </div>
        <div className="case-bottom">
          <Link href="/#projects">← Explore more work</Link>
          <a href={project.github} target="_blank" rel="noreferrer">
            Read the implementation ↗
          </a>
        </div>
      </main>
      <BaxAI />
    </>
  );
}
