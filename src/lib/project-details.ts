import { projects, type Project } from "./projects";
export type CaseStudy = {
  slug: string;
  match: string;
  label: string;
  category: string;
  result: string;
  problem: string;
  approach: string[];
  challenge: string;
  outcome: string;
  flow: string[];
};
export const caseStudies: CaseStudy[] = [
  {
    slug: "starship-ai",
    match: "Starship AI",
    label: "DOCUMENT RESEARCH / LOCAL AI",
    category: "AI / ML",
    result: "Cited findings and a downloadable task checklist",
    problem:
      "Incident reports, design docs, and test plans can tell different parts of the same story. Starship AI brings the relevant passages into one workspace so readers can follow the answer back to the source.",
    approach: [
      "Visitors add text files, paste notes, or load a fictional bike-share outage. The app chunks the documents and ranks excerpts on the device.",
      "Qwen2.5 1.5B uses WebLLM in a WebGPU worker to propose search terms and draft findings and follow-up tasks from selected evidence.",
      "The map shows which search retrieved each excerpt while the model drafts the brief. Visitors can inspect citations, reopen earlier runs, and download a Markdown checklist with references.",
    ],
    challenge:
      "A generated citation needs to point to an excerpt the reader can inspect. The app rejects missing or unknown excerpt IDs and lets readers open the source text to check whether it supports the claim.",
    outcome:
      "The demo investigates a stale bike-share map across three fictional documents. The full app is a static deployment, with optional WebGPU generation and no paid inference endpoint.",
    flow: ["Local documents", "Plan and search", "Evidence graph", "Brief and tasks"],
  },
  {
    slug: "touchline-lab",
    match: "Touchline Lab",
    label: "COMPUTER VISION / SPORTS",
    category: "AI / ML",
    result: "100% identity retention in 24 synthetic crossing sequences",
    problem:
      "Reviewing sports footage by hand makes it difficult to compare player movement across a sequence of frames.",
    approach: [
      "Run a pretrained object detector on local video frames in the browser.",
      "Associate detections across frames to construct player tracks and derive image-space movement measurements.",
      "Inspect a repeatable sample sequence or analyze a local clip, then export track measurements for analysis.",
    ],
    challenge:
      "Occlusion and camera movement can disrupt identity tracking. Image-space distances depend on the camera angle and require calibration before they can represent real-world speed.",
    outcome:
      "In a fixed synthetic benchmark, velocity-assisted tracking retained identities in 1,104/1,104 observations versus 528/1,104 for nearest-centroid tracking. A real detector also processed a generated WebM clip in Edge. The benchmark measures synthetic association, and real-match accuracy remains unevaluated.",
    flow: ["Video frames", "Object detection", "Track association", "Movement analysis"],
  },
  {
    slug: "gesture-desk",
    match: "GestureDesk",
    label: "COMPUTER VISION / INTERACTION",
    category: "AI / ML",
    result: "97 → 26 incorrect state frames in a synthetic benchmark",
    problem:
      "Camera-based interfaces need to translate noisy hand landmarks into deliberate, repeatable actions.",
    approach: [
      "Use MediaPipe hand tracking to estimate landmarks on the device.",
      "Interpret landmark geometry through gesture classification and temporal state to control the workspace.",
      "Provide direct input and a guided landmark demonstration for visitors without a camera.",
    ],
    challenge:
      "Landmarks fluctuate when hands move rapidly, change angle, or leave the frame. Gesture state must handle missing observations and avoid accidental repeated actions.",
    outcome:
      "On 800 synthetic landmark frames, adding debounce and hysteresis reduced incorrect state frames from 97 to 26 and produced all 10 expected pen-down events. Browser tests exercised model initialization and inference on a simulated camera stream, pointer and keyboard drawing, replay, export, and denied-camera fallback.",
    flow: ["Camera frames", "Hand landmarks", "Gesture state", "Workspace actions"],
  },
  {
    slug: "model-harbor",
    match: "ModelHarbor",
    label: "AI INFRASTRUCTURE / INFERENCE",
    category: "Systems",
    result: "12/12 simulated requests · bounded inference concurrency",
    problem:
      "Local language models have limited compute resources, making request scheduling and model selection important for reliable inference.",
    approach: [
      "A Python service handles inference requests and connects to an Ollama server running on the same machine.",
      "A bounded request scheduler controls concurrent inference and tracks request outcomes.",
      "A monitoring interface exposes workload and response metrics. A browser simulation lets visitors explore scheduling without a running model server.",
    ],
    challenge:
      "Model availability and response times vary. The gateway must handle failed or timed-out requests while protecting its execution capacity.",
    outcome:
      "The repository includes a runnable local service, a test provider, and an optional CrewAI workflow for inventory and workload reports. In a fixed 12-request simulation, p95 request latency fell from 6,882 ms with one worker to 3,642 ms with two. These are virtual workload measurements.",
    flow: ["Inference requests", "Router + queue", "Local Ollama", "Metrics"],
  },
  {
    slug: "queryscope",
    match: "QueryScope",
    label: "NEW / DATABASE ENGINEERING",
    category: "Data",
    result: "50,000 sample orders · real SQLite",
    problem:
      "Database performance is difficult to understand from timings alone. QueryScope lets visitors run a query, see the execution plan, and test whether an index helps.",
    approach: [
      "SQLite runs through sql.js and WebAssembly in a dedicated browser worker, separate from the interface.",
      "A deterministic generator creates 50,000 synthetic orders, 2,000 customers, and 24 products. Guided queries cover lookups, joins, aggregates, CTEs, and window functions.",
      "Index comparisons use a transaction that is always rolled back. Both variants receive a warm-up and seven measured runs; the interface displays the median and both plans.",
    ],
    challenge:
      "Keep experiments repeatable while accepting read queries. Query-only mode, statement validation, capped results, and a worker timeout bound the sandbox. Index experiments preserve the original database.",
    outcome:
      "Tests verify changed query plans, identical results, rollback, write rejection, reproducible datasets, and CSV export. Timings are measurements on the visitor’s device, not universal performance claims.",
    flow: ["SQL editor", "Browser worker", "SQLite / WASM", "Plan + results"],
  },
  {
    slug: "taskforge",
    match: "TaskForge",
    label: "BACKEND / CONCURRENCY",
    category: "Backend",
    result: "100 jobs · 8 workers · 10/10 retries recovered",
    problem:
      "Background jobs need to survive temporary errors and unresponsive workers while preserving execution history.",
    approach: [
      "FastAPI accepts jobs and exposes results, attempts, and events. PostgreSQL stores durable execution state.",
      "Redis priority queues coordinate workers. Fenced leases, heartbeat checks, timeouts, and exponential retries manage ownership and recovery.",
      "Docker Compose starts the services together. Unit and integration tests run in GitHub Actions.",
    ],
    challenge:
      "A worker can become unresponsive after claiming a job. Lease fencing prevents an old owner from committing a stale result after recovery.",
    outcome:
      "A verified CI run completed 100/100 jobs across eight observed workers and recovered all 10 deliberately introduced transient failures. Deployment files are included; no public cloud backend is claimed.",
    flow: ["REST API", "Redis priorities", "Workers", "PostgreSQL history"],
  },
  {
    slug: "signaldock",
    match: "SignalDock",
    label: "DATA INFRASTRUCTURE",
    category: "Backend",
    result: "1,000-event integration test",
    problem:
      "Logs need reliable ingestion, useful search, and a connection to system health.",
    approach: [
      "A FastAPI endpoint writes incoming events durably to PostgreSQL before dispatching them through Redis Streams.",
      "Consumer-group workers index events with replay-safe writes, recovery, and UUID deduplication.",
      "The workspace includes service and severity filters, trace search, error rates, p95 latency, and worker health.",
    ],
    challenge:
      "Processing may fail between a database commit and a stream acknowledgement. Idempotent indexing allows replay without duplicate results.",
    outcome:
      "Integration verification processed 1,000 events with PostgreSQL and Redis. Docker smoke checks exercise independent workers. Deployment configuration is available for a future host.",
    flow: [
      "Event API",
      "Durable intake",
      "Redis Streams",
      "Search + analytics",
    ],
  },
  {
    slug: "bax-os",
    match: "Bax OS",
    label: "SYSTEMS / LOW-LEVEL",
    category: "Systems",
    result: "BIOS boot → x86_64 C kernel",
    problem:
      "Explore what happens before an application runs by building an operating system from the boot process upward.",
    approach: [
      "A BIOS boot sector and loader establish x86_64 long mode and enter a freestanding C kernel.",
      "The kernel includes VGA and COM1 serial output, interrupt setup, a PIT timer, and PS/2 input.",
      "A shell exposes help, clear, about, and uptime. QEMU provides a repeatable development environment.",
    ],
    challenge:
      "Early boot and interrupt failures have little built-in visibility. Serial output and small initialization steps help locate faults before normal OS services exist.",
    outcome:
      "The kernel boots in QEMU and exposes a console. This is an educational kernel, with its implementation and build instructions available for inspection.",
    flow: ["BIOS boot", "Long-mode loader", "C kernel", "Keyboard + shell"],
  },
  {
    slug: "drone-fire",
    match: "Drone Fire",
    label: "COMPUTER VISION",
    category: "AI / ML",
    result: "Video → detections → evidence",
    problem:
      "Explore how normal and thermal drone video can help identify people and hazards in emergency-response footage.",
    approach: [
      "Python/OpenCV combines generic YOLOv8, fire, and thermal-person detectors for multiple video inputs.",
      "A scikit-learn classifier assigns risk categories. CSV logs and selected high-risk frames preserve evidence.",
      "DVC tracks datasets and model assets. FFmpeg stream mapping supports full-video processing.",
    ],
    challenge:
      "Normal and thermal footage require different detectors, while downstream results need consistent events. Stream selection also determines which frames reach the pipeline.",
    outcome:
      "The personal project produces detection events, risk labels, and evidence frames. It is separate from the TTI research internship and is not a validated emergency-response safety system.",
    flow: [
      "Video inputs",
      "OpenCV + detectors",
      "Risk classification",
      "Logs + evidence",
    ],
  },
  {
    slug: "vaultline",
    match: "Vaultline",
    label: "BACKEND / STORAGE",
    category: "Backend",
    result: "Versions · scoped sharing · expiring links",
    problem:
      "Store file bytes, metadata, and access rules coherently while keeping earlier versions available.",
    approach: [
      "FastAPI handles JWT accounts and file operations. PostgreSQL stores metadata; S3-compatible storage holds objects.",
      "SHA-256 identities deduplicate matching bytes within an owner’s account. Version references are immutable at the application level.",
      "Permission checks precede short-lived download URLs. Docker uses MinIO for actual S3-compatible downloads.",
    ],
    challenge:
      "Database records and object storage do not share a transaction. The project documents orphan-object boundaries and serializes concurrent metadata updates.",
    outcome:
      "Tests cover access control, storage, versions, and PostgreSQL concurrency. The workspace demonstrates uploads, history, and read-only grants. AWS configuration is prepared.",
    flow: [
      "Authorized API",
      "SHA-256 identity",
      "S3 objects",
      "PostgreSQL versions",
    ],
  },
];
export const featured = caseStudies.map((study) => ({
  study,
  project: projects.find((p) => p.title.startsWith(study.match))!,
}));
export function studyFor(project: Project) {
  return caseStudies.find((s) => project.title.startsWith(s.match));
}
export function categoryFor(project: Project) {
  const study = studyFor(project);
  if (study) return study.category;
  if (/LLM|AI |Neural|Atlas|Aegis|MCP|Stock/.test(project.title))
    return "AI / ML";
  if (/FileGuard|CloudQueue/.test(project.title)) return "Systems";
  return "Web apps";
}
