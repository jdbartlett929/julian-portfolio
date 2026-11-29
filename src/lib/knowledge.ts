import { projects } from "./projects";
import { caseStudies } from "./project-details";
import type { KnowledgeNote } from "./retrieval";
export const knowledge: KnowledgeNote[] = [
  {
    id: "about",
    title: "Julian Bartlett — background, education, contact",
    keywords:
      "who julian education degree college school GPA graduation email contact hire interview strengths best recommend strongest skills experience",
    text: "Julian Bartlett studies Computer Science at North Carolina A&T State University, expecting a Bachelor of Science in December 2027 with GPA 3.5. He earned an Associate of Arts at College of The Albemarle in June 2025 with GPA 4.0. He is based in Greensboro, North Carolina and is seeking Summer 2027 software engineering internships. His projects demonstrate Python backend development, databases, tests, C systems work, Java, TypeScript, and web interfaces. Start with TaskForge for backend concurrency, Bax OS for low-level systems, and QueryScope for SQL and browser engineering. Email: julbartl929@gmail.com. GitHub: github.com/jdbartlett929.",
    url: "/#about",
  },
  {
    id: "experience",
    title: "Work experience — TTI internship and T-Mobile",
    keywords:
      "work experience internship research tti mobile customer troubleshooting smoke fire",
    text: "At Texas A&M Transportation Institute, May–August 2026, Julian researched low-visibility challenges for detecting people in smoke and fire using computer vision and translated findings into system requirements for a proposed emergency-response drone pipeline. Specific programming tools and measurable implementation results at TTI are not confirmed. The separate Drone Fire Intelligence project uses Python and ML tools; do not attribute those implementations to the internship. At T-Mobile, March–August 2025, he troubleshot phone issues, activations, and service problems and explained fixes clearly to customers. No customer counts or sales metrics are verified.",
    url: "/#about",
  },
  ...projects.map((p, i) => {
    const study = caseStudies.find((s) => p.title.startsWith(s.match));
    return {
      id: "project-" + i,
      title: p.title,
      keywords: p.tech.join(" "),
      text:
        p.description +
        " Technologies: " +
        p.tech.join(", ") +
        ". " +
        (study
          ? study.approach.join(" ") +
            " " +
            study.challenge +
            " " +
            study.outcome
          : "") +
        (p.live
          ? " Demo: " + p.live
          : ". Source code available; no public running backend is implied."),
      url: study ? "/projects/" + study.slug : p.github,
    };
  }),
  {
    id: "assistant",
    title: "Bax AI — local language model and privacy",
    keywords:
      "bax ai assistant model local offline api privacy chat gpu webgpu",
    text: "Bax AI offers portfolio search using locally ranked notes, and optional generative chat using a downloaded Qwen2.5 1.5B model via WebLLM and WebGPU. No API key or paid AI service is used. Model files and the GPU runtime download from Hugging Face and MLC on first use; network is required for those assets. Chat inference runs on the visitor’s device. Conversations remain in component memory and clear on page refresh; no transcript is sent to an AI server. A compatible GPU/browser and around 2 GB GPU memory are needed. Local models can make mistakes: source links and verified notes remain visible.",
    url: "/#contact",
  },
];
