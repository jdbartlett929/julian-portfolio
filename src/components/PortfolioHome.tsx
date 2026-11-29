import Link from "next/link";
import Navbar from "@/components/Navbar";
import BaxAI from "@/components/BaxAI";
import ProjectCard from "./ProjectCard";
import ProjectArchive from "./ProjectArchive";
import { featured } from "@/lib/project-details";
const skills = [
  { name: "Languages", items: "Python · Java · C · TypeScript · SQL" },
  {
    name: "Backend & data",
    items: "FastAPI · PostgreSQL · Redis · REST APIs · SQLite",
  },
  {
    name: "Systems & delivery",
    items: "Linux · Docker · GitHub Actions · Git · x86_64",
  },
  {
    name: "Interfaces & ML",
    items: "React · Next.js · OpenCV · scikit-learn · YOLOv8",
  },
];
export default function PortfolioHome() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow availability">
              <span /> SUMMER 2027 / INTERNSHIPS
            </p>
            <p className="hero-name">
              Julian Bartlett <span>— Software Engineer</span>
            </p>
            <h1>
              Reliable software.
              <br />
              <span>From the ground up.</span>
            </h1>
            <p className="hero-description">
              Computer Science at North Carolina A&amp;T. I build backend
              systems, useful interfaces, and the occasional operating system.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work ↘
              </a>
              <a
                className="button button-outline"
                href="/Julian-Bartlett-Resume-Summer-2027.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View resume ↗
              </a>
            </div>
            <p className="hero-location">
              GREENSBORO, NC <span> / </span> B.S. COMPUTER SCIENCE · DEC 2027
            </p>
          </div>
          <div className="hero-system" aria-label="Selected engineering work">
            <div className="system-top">
              <span className="terminal-dots">● ● ●</span>
              <span>julian / engineering.log</span>
              <span className="system-live">● BUILDING</span>
            </div>
            <div className="system-body">
              <p className="code-comment">{"// Ideas become working systems."}</p>
              {[
                {
                  slug: "taskforge",
                  title: "Coordinate the work.",
                  text: "Queues, workers, recovery.",
                },
                {
                  slug: "signaldock",
                  title: "Understand the signal.",
                  text: "Events, traces, useful answers.",
                },
                {
                  slug: "bax-os",
                  title: "Start at the hardware.",
                  text: "A bootloader. A kernel. A shell.",
                },
              ].map((row, i) => (
                <Link
                  key={row.slug}
                  href={`/projects/${row.slug}`}
                  className="system-row"
                >
                  <span className="system-number">0{i + 1}</span>
                  <div>
                    <strong>{row.title}</strong>
                    <p>{row.text}</p>
                  </div>
                  <span>↗</span>
                </Link>
              ))}
              <div className="system-command">
                <span>λ</span> curiosity <b>→</b> code <b>→</b> verification
                <span className="cursor-block" />
              </div>
            </div>
          </div>
        </section>
        <div className="proof-strip wrap">
          <div>
            <span>01 / SYSTEMS</span>
            <strong>100 jobs. 8 workers.</strong>
            <small>TaskForge CI verification</small>
          </div>
          <div>
            <span>02 / DATA</span>
            <strong>1,000 events tested.</strong>
            <small>SignalDock integration run</small>
          </div>
          <div>
            <span>03 / FOUNDATIONS</span>
            <strong>BIOS to C kernel.</strong>
            <small>Bax OS running in QEMU</small>
          </div>
        </div>
        <section id="projects" className="work-section wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK / 01—06</p>
              <h2>Built to be explored.</h2>
            </div>
            <p>
              Six projects. Different challenges.
              <br />
              Source, decisions, and results.
            </p>
          </div>
          <div className="project-grid">
            {featured.map(({ project }, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                lead={i === 0 || i === featured.length - 1}
              />
            ))}
          </div>
          <ProjectArchive />
        </section>
        <section id="about" className="about-section wrap">
          <div>
            <p className="eyebrow">THE PERSON BEHIND THE CODE</p>
            <h2>
              Curiosity, with
              <br />
              <span className="muted">follow-through.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m Julian, a Computer Science student at North Carolina A&amp;T.
              I like projects that make me understand what happens underneath
              the interface—how a worker recovers, how a query finds a row, or
              how a kernel handles its first keystroke.
            </p>
            <p>
              At Texas A&amp;M Transportation Institute, I researched
              low-visibility computer-vision challenges for emergency-response
              drones. At T-Mobile, I practiced turning technical problems into
              clear, practical next steps for customers.
            </p>
            <div className="education">
              <div>
                <span>2027 / EXPECTED</span>
                <strong>North Carolina A&amp;T</strong>
                <p>B.S. Computer Science · GPA 3.5</p>
              </div>
              <div>
                <span>2025 / COMPLETED</span>
                <strong>College of The Albemarle</strong>
                <p>Associate of Arts · GPA 4.0</p>
              </div>
            </div>
          </div>
        </section>
        <section id="skills" className="skills-section wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE TOOLKIT</p>
              <h2>Tools with a purpose.</h2>
            </div>
            <p>Used across the work above.</p>
          </div>
          <div className="skill-grid">
            {skills.map((g, i) => (
              <div key={g.name}>
                <span className="skill-number">0{i + 1}</span>
                <h3>{g.name}</h3>
                <p>{g.items}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-section wrap">
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>
            Have a challenge
            <br />
            worth working on?
          </h2>
          <p>
            I’m looking for Summer 2027 software engineering internships.
            <br />
            Let’s talk about what I can help build.
          </p>
          <a className="contact-email" href="mailto:julbartl929@gmail.com">
            julbartl929@gmail.com <span>↗</span>
          </a>
          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/julian-b-bbba61331/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/jdbartlett929"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              href="/Julian-Bartlett-Resume-Summer-2027.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume ↗
            </a>
          </div>
        </section>
        <footer className="site-footer wrap">
          <a href="#">
            JB<span> / </span>Julian Bartlett
          </a>
          <span>Built with intention. Always learning.</span>
          <a href="#projects">Back to the work ↑</a>
        </footer>
      </main>
      <BaxAI />
    </>
  );
}
