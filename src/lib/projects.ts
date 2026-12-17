export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  image?: string;
  icon?: string;
  architecture?: string[];
  docs?: string;
  slug?: string;
};

export const projects: Project[] = [
  {
    title: "Starship AI — Document Research Agent",
    description:
      "Investigate a question across project documents. A browser-local model plans searches, maps source excerpts, and drafts cited findings and follow-up tests you can export.",
    tech: ["TypeScript", "Next.js", "WebLLM", "WebGPU", "Qwen2.5"],
    github: "https://github.com/jdbartlett929/starship-ai",
    live: "https://jdbartlett929.github.io/starship-ai/",
    image: "/project-images/starship-ai.jpg",
    slug: "starship-ai",
  },
  {
    title: "Touchline Lab — Sports Video Analytics",
    description:
      "Analyze sports footage with browser-based object detection and multi-object tracking. Review player movement, inspect tracks on the video, and export measurements for further analysis.",
    tech: ["JavaScript", "TensorFlow.js", "Computer Vision", "Object Tracking", "Canvas"],
    github: "https://github.com/jdbartlett929/touchline-lab",
    live: "https://jdbartlett929.github.io/touchline-lab/",
    image: "/project-images/touchline-lab.png",
    icon: "/project-icons/touchline-lab.svg",
    slug: "touchline-lab",
  },
  {
    title: "GestureDesk — Hand-Controlled Workspace",
    description:
      "A camera-driven workspace that uses hand landmarks and gesture recognition to control an interactive canvas in real time. Includes a guided demo and direct input controls.",
    tech: ["JavaScript", "MediaPipe", "Hand Tracking", "Canvas", "Web APIs"],
    github: "https://github.com/jdbartlett929/gesture-desk",
    live: "https://jdbartlett929.github.io/gesture-desk/",
    image: "/project-images/gesture-desk.png",
    icon: "/project-icons/gesture-desk.svg",
    slug: "gesture-desk",
  },
  {
    title: "ModelHarbor — Local AI Inference Gateway",
    description:
      "A self-hosted inference gateway for local language models with bounded concurrency, request routing, and operational metrics. Explore the scheduler through an interactive public demo or run the service with Ollama.",
    tech: ["Python", "FastAPI", "Ollama", "CrewAI", "asyncio", "pytest"],
    github: "https://github.com/jdbartlett929/model-harbor",
    live: "https://jdbartlett929.github.io/model-harbor/",
    image: "/project-images/model-harbor.png",
    icon: "/project-icons/model-harbor.svg",
    slug: "model-harbor",
  },
  {
    title: "QueryScope — SQL Performance Lab",
    description:
      "Run real SQLite queries in a browser worker, inspect execution plans, and compare index performance against 50,000 reproducible sample orders. Includes joins, window functions, CSV export, and isolated index experiments.",
    tech: ["JavaScript", "SQL", "SQLite", "WebAssembly", "Web Workers"],
    github: "https://github.com/jdbartlett929/queryscope",
    live: "https://jdbartlett929.github.io/queryscope/",
    image: "/project-images/queryscope.jpg",
    slug: "queryscope",
  },
  {
    title: "Skyline Weather",
    description:
      "A responsive weather forecast workspace with live city search, current conditions, an interactive hourly temperature chart, seven-day outlooks, saved places, and Fahrenheit/Celsius switching.",
    tech: ["JavaScript", "Open-Meteo API", "CSS", "Local Storage", "Node.js"],
    github: "https://github.com/jdbartlett929/skyline-weather",
    live: "https://jdbartlett929.github.io/skyline-weather/",
    image: "/project-images/skyline-weather.png",
  },
  {
    title: "TaskForge — Distributed Job Queue",
    description:
      "A Python task-processing system with PostgreSQL job history, Redis priorities, concurrent workers, fenced leases, retries, and timeouts. Verified with 100 jobs across 8 workers and recovery of all 10 deliberate transient failures.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "pytest"],
    github: "https://github.com/jdbartlett929/taskforge",
    docs: "https://github.com/jdbartlett929/taskforge/blob/main/docs/ARCHITECTURE.md",
    image: "/project-images/taskforge.png",
  },
  {
    title: "SignalDock — Cloud Log & Analytics",
    description:
      "A durable event-ingestion platform with Redis Streams consumers, replay-safe PostgreSQL indexing, searchable logs, error-rate and latency analytics, and worker monitoring. Includes automated integration and Docker tests.",
    tech: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis Streams",
      "Docker",
      "GitHub Actions",
    ],
    github: "https://github.com/jdbartlett929/signaldock",
    docs: "https://github.com/jdbartlett929/signaldock#processing-guarantees-and-limits",
    image: "/project-images/signaldock.png",
  },
  {
    title: "Vaultline — Cloud File Storage",
    description:
      "A versioned file-storage backend with JWT accounts, PostgreSQL metadata, S3-compatible objects, SHA-256 deduplication, read-only sharing, and expiring download links. Includes a file workspace and AWS deployment configuration.",
    tech: ["Python", "FastAPI", "PostgreSQL", "AWS S3", "JWT", "Docker"],
    github: "https://github.com/jdbartlett929/vaultline",
    docs: "https://github.com/jdbartlett929/vaultline#storage-design",
    image: "/project-images/vaultline.png",
  },
  {
    title: "Bax OS / Hobby Operating System",
    live: "https://jdbartlett929.github.io/OS-Project/",
    description:
      "An educational x86_64 hobby operating system with a BIOS bootloader and freestanding C kernel, plus VGA, serial, interrupt, timer, keyboard, and shell code.",
    tech: ["C", "x86_64 Assembly", "Zig", "BIOS", "Kernel"],
    github: "https://github.com/jdbartlett929/OS-Project",
    image: "/project-images/bax-os.png",
  },
  {
    title: "Stock Market Predictor",
    live: "https://jdbartlett929.github.io/stock-market-predictor/",
    description:
      "A full-stack machine-learning dashboard that uses historical AAPL data and a leakage-aware Random Forest model to predict next-day direction and compare it with a baseline.",
    tech: ["Next.js", "TypeScript", "Python", "scikit-learn", "Random Forest"],
    github: "https://github.com/jdbartlett929/stock-market-predictor",
    image: "/project-images/stock-market-predictor.png",
  },
  {
    title: "LLM Regression Detection System",
    live: "https://jdbartlett929.github.io/llm-regression-guard/",
    description:
      "A CI/CD evaluation platform that compares prompt and adapter changes against a golden dataset, generates reports, and blocks configured quality regressions.",
    tech: ["Next.js", "TypeScript", "Python", "GitHub Actions", "JSON Schema"],
    github: "https://github.com/jdbartlett929/llm-regression-guard",
    image: "/project-images/llm-regression-guard.png",
  },
  {
    title: "Spending Tracker",
    live: "https://jdbartlett929.github.io/spending-tracker/",
    description:
      "A privacy-focused financial dashboard that parses CSV statements in the browser, applies transparent categories, detects recurring charges, and visualizes spending.",
    tech: ["Next.js", "TypeScript", "React", "LocalStorage", "CSV"],
    github: "https://github.com/jdbartlett929/spending-tracker",
    image: "/project-images/spending-tracker.png",
  },
  {
    title: "AI Job Search Agent",
    live: "https://jdbartlett929.github.io/ai-product-lab/projects/job-search-agent/",
    description:
      "A recruiter-ready agent workflow that matches a resume to relevant openings, explains fit, and organizes application deadlines.",
    tech: ["Python", "Browserbase", "OpenAI", "PostgreSQL"],
    github: "https://github.com/jdbartlett929/ai-product-lab",
    slug: "job-search-agent",
    image: "/project-images/job-search-agent.png",
  },
  {
    title: "AI GitHub Issue Agent",
    live: "https://jdbartlett929.github.io/ai-product-lab/projects/github-issue-agent/",
    description:
      "An engineering agent that traces an issue through a repository, locates relevant files, proposes a fix, and prepares draft-PR checks.",
    tech: ["GitHub API", "Python", "OpenAI", "Docker"],
    github: "https://github.com/jdbartlett929/ai-product-lab",
    slug: "github-issue-agent",
    image: "/project-images/github-issue-agent.png",
  },
  {
    title: "Personal MCP Assistant",
    live: "https://jdbartlett929.github.io/ai-product-lab/projects/personal-mcp-assistant/",
    description:
      "A context-aware assistant that combines calendar and notes information through a transparent MCP-style tool workflow.",
    tech: ["TypeScript", "MCP SDK", "OpenAI", "PostgreSQL"],
    github: "https://github.com/jdbartlett929/ai-product-lab",
    slug: "personal-mcp-assistant",
    image: "/project-images/personal-mcp-assistant.png",
  },
  {
    title: "Real-Time AI Interview Coach",
    live: "https://jdbartlett929.github.io/ai-product-lab/projects/interview-coach/",
    description:
      "A voice-interview practice experience with adaptive follow-up questions, structured feedback, and a live communication scorecard.",
    tech: ["Realtime API", "WebRTC", "React", "FastAPI"],
    github: "https://github.com/jdbartlett929/ai-product-lab",
    slug: "interview-coach",
    image: "/project-images/interview-coach.png",
  },
  {
    title: "Concert & Festival Finder",
    live: "https://jdbartlett929.github.io/ai-product-lab/projects/concert-finder/",
    description:
      "A personalized live-events discovery tool with followed artists, saved shows, pricing, and calendar-ready plans.",
    tech: ["React", "Ticketmaster API", "Firebase"],
    github: "https://github.com/jdbartlett929/ai-product-lab",
    slug: "concert-finder",
    image: "/project-images/concert-finder.png",
  },
  {
    title: "ResolveAI",
    description:
      "A smart issue operations platform with AI-generated impact summaries, next actions, protected routes, signed HttpOnly sessions, session rotation, validation, and rate limiting.",
    tech: ["Next.js", "TypeScript", "React", "AI Summaries", "Secure Sessions"],
    github: "https://github.com/jdbartlett929/resolve-ai",
    image: "/project-images/resolve-ai.png",
  },
  {
    title: "Neural Relay",
    live: "https://jdbartlett929.github.io/neural-relay/",
    description:
      "A real-time LLM operations console with WebSocket streaming, model adapters, correlation IDs, telemetry, event tracing, heartbeats, and automatic reconnection.",
    tech: ["React", "TypeScript", "WebSockets", "Node.js", "LLM Systems"],
    github: "https://github.com/jdbartlett929/neural-relay",
    image: "/project-images/neural-relay.png",
  },
  {
    title: "Drone Fire Intelligence",
    description:
      "A multi-model computer-vision pipeline for normal and thermal drone footage that detects people, vehicles, fire, and thermal targets, then classifies operational risk and records evidence.",
    tech: ["Python", "OpenCV", "YOLOv8", "scikit-learn", "DVC"],
    github: "https://github.com/jdbartlett929/drone-fire-intelligence",
    image: "/project-images/drone-fire-intelligence.jpg",
  },
  {
    title: "LedgerLens for Excel",
    live: "https://jdbartlett929.github.io/ledgerlens-excel-addin/",
    description:
      "A finance-focused Microsoft Excel add-in with one-click formulas, credit analysis, chart generation, data cleanup, risk flags, and executive summaries.",
    tech: ["TypeScript", "React", "Office.js", "Excel API", "Vite"],
    github: "https://github.com/jdbartlett929/ledgerlens-excel-addin",
    image: "/project-images/ledgerlens-excel.png",
  },
  {
    title: "Personal Portfolio",
    description:
      "A personal portfolio project built to present my work, technical growth, and web development progress.",
    tech: ["Python"],
    github: "https://github.com/jdbartlett929/comp163-personal-portfolio",
    image: "/project-images/comp163.png",
  },
  {
    title: "StreamVault",
    live: "https://jdbartlett929.github.io/streamvault/",
    description:
      "Netflix-inspired streaming dashboard built with Next.js, TypeScript, and Tailwind CSS. Includes movie cover cards, a featured hero section, search, genre filtering, responsive design, and a watchlist feature.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    github: "https://github.com/jdbartlett929/streamvault",
    image: "/project-images/streamvault.png",
  },
  {
    title: "Task Tracker",
    live: "https://jdbartlett929.github.io/task-tracker/",
    description:
      "Interactive task management demo where visitors can create, prioritize, filter, complete, and remove project tasks instantly.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    github: "https://github.com/jdbartlett929/task-tracker",
    image: "/project-images/task-tracker.png",
  },
  {
    title: "DevBoard",
    live: "https://jdbartlett929.github.io/devboard/",
    description:
      "Interactive GitHub analytics dashboard built with Next.js, TypeScript, Tailwind CSS, GitHub API, and Recharts. Visualizes repository metrics, language usage, and developer activity through a modern dashboard interface.",
    tech: ["Next.js", "TypeScript", "GitHub API", "Recharts"],
    github: "https://github.com/jdbartlett929/devboard",
    image: "/project-images/devboard.png",
  },
  {
    title: "CareerPilot",
    live: "https://jdbartlett929.github.io/careerpilot/",
    description:
      "Interactive career dashboard for managing job applications, tracking interviews and offers, and analyzing resume keywords.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    github: "https://github.com/jdbartlett929/careerpilot",
    image: "/project-images/careerpilot.png",
  },
  {
    title: "Online Voting System",
    live: "https://jdbartlett929.github.io/online-voting-system/",
    description:
      "A responsive fictional election platform with one-vote-per-browser demo logic and live results.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React", "LocalStorage"],
    github: "https://github.com/jdbartlett929/online-voting-system",
    image: "/project-images/online-voting-system.png",
  },
  {
    title: "CloudQueue",
    live: "https://jdbartlett929.github.io/aws-cloudqueue/",
    description:
      "AWS serverless file-processing and operations dashboard with an event-driven S3, SQS, Lambda, DynamoDB, and CloudWatch architecture.",
    tech: ["AWS", "Next.js", "TypeScript", "Lambda", "S3", "SQS"],
    github: "https://github.com/jdbartlett929/aws-cloudqueue",
    image: "/project-images/aws-cloudqueue.png",
  },
  {
    title: "Atlas Agent",
    live: "https://jdbartlett929.github.io/atlas-agent/",
    description:
      "A no-key browser-local agent with conversational planning, text summarization, calculations, code-review tools, persistent history, and editable artifacts.",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "LocalStorage"],
    github: "https://github.com/jdbartlett929/atlas-agent",
    image: "/project-images/atlas-agent.png",
  },
  {
    title: "Aegis Command",
    live: "https://jdbartlett929.github.io/aegis-command/",
    description:
      "An original cinematic voice assistant with 1,600 natural-language commands, speech recognition, spoken responses, timers, task automation, briefings, and decision analysis.",
    tech: ["Next.js", "TypeScript", "React", "Web Speech API", "Automation"],
    github: "https://github.com/jdbartlett929/aegis-command",
    image: "/project-images/aegis-command.png",
  },
  {
    title: "FileGuard Pro",
    description:
      "Java desktop cybersecurity tool that creates SHA-256 file baselines, scans folders for tampering, detects modified, deleted, and newly added files, calculates risk levels, and exports security reports.",
    tech: ["Java", "Swing", "SHA-256", "Cybersecurity", "File I/O"],
    github: "https://github.com/jdbartlett929/fileguard-pro",
    image: "/project-images/fileguard-pro.png",
  },
];
