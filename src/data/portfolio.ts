export interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  shortLabel: string;
  category: string;
  period: string;
  summary: string;
  impactLine: string;
  problem: string;
  whatIBuilt: string[];
  decisions: { title: string; detail: string }[];
  stack: string[];
  nodes: DiagramNode[];
}

export const SITE_PROFILE = {
  name: "Surendhar Palanisamy",
  shortName: "Suren",
  location: "Chennai, India",
  timezone: "IST (UTC+5:30)",
  email: "surendhar2k18@gmail.com",
  xUrl: "https://x.com/juz_ren",
  xHandle: "@juz_ren",
  githubUrl: "https://github.com/surendhar-palanisamy",
  availability: "Open to remote roles & scoped contracts",
  headline:
    "Engineer building real-time video pipelines, serverless GPU systems, and production web apps.",
  intro: [
    "I'm Suren, based in Chennai and working remotely with small teams across North America, Europe, and Australia. Over the last four years I've worked mostly on real-time video and camera streaming, computer vision on serverless GPUs, and desktop tools in Tauri and Rust.",
    "I also build Python and Next.js web applications, financial data pipelines, and self-evolving agent workflows. Below are three systems I shipped end to end.",
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "serverless-gpu-video-pipeline",
    title: "Serverless GPU & Desktop 3D Mapping Pipeline",
    shortLabel: "GPU & Desktop Tooling",
    category: "Serverless GPU · Rust / Tauri",
    period: "2023 – 2025",
    summary:
      "Moved monolithic indoor-mapping ML inference to pay-per-inference Modal GPU workers and replaced manual SSH uploads with a cross-platform Tauri desktop app.",
    impactLine: "Eliminated idle GPU spend and manual SSH workflows",
    problem:
      "Indoor 3D map generation ran on always-on GPU servers that burned budget during quiet periods. Operators also had to SSH into remote machines manually to upload 360-degree capture videos and inspect map outputs.",
    whatIBuilt: [
      "Separated the API serving layer (Koyeb) from GPU compute (Modal), running each building floor section as an independent serverless GPU job for horizontal scaling.",
      "Switched GPU billing to pay-per-inference on Modal so zero compute cost accrues between map builds.",
      "Built a cross-platform Tauri (Rust) and Python desktop app that ingests 360-degree video straight into Modal volumes with automated GitHub Actions builds for macOS (.dmg) and Windows (.exe).",
      "Built an internal LabelMe-inspired annotation desktop app so operators can draw and export floor boundary files directly from processed maps.",
    ],
    decisions: [
      {
        title: "Per-floor job fan-out instead of one large job",
        detail:
          "Splitting multi-floor buildings into independent Modal functions isolated retries to a single floor and removed manual queue management.",
      },
      {
        title: "Tauri (Rust) over Electron for field operators",
        detail:
          "Kept installer sizes small and native file-system ingestion fast on operator laptops without bundling Chromium.",
      },
      {
        title: "Decoupled API plane from GPU cold starts",
        detail:
          "Keeping lightweight orchestration on Koyeb ensured fast UI responses while heavy video reconstruction ran asynchronously on Modal.",
      },
    ],
    stack: [
      "Modal",
      "Python",
      "Rust",
      "Tauri",
      "Koyeb",
      "Docker",
      "GitHub Actions",
    ],
    nodes: [
      {
        id: "capture",
        label: "360° Video",
        sublabel: "Operator laptop",
        detail:
          "Operators select raw 360-degree building captures locally with zero SSH or terminal steps.",
      },
      {
        id: "tauri",
        label: "Tauri App",
        sublabel: "Rust + Python",
        detail:
          "Cross-platform .dmg / .exe desktop client validates captures and streams uploads straight into Modal volumes.",
      },
      {
        id: "modal",
        label: "Modal GPUs",
        sublabel: "Per-floor jobs",
        detail:
          "Each floor runs as an isolated serverless GPU function billed strictly per inference second.",
      },
      {
        id: "annotate",
        label: "Map Tool",
        sublabel: "Boundary editor",
        detail:
          "LabelMe-inspired annotation app loads processed maps from Modal storage to export navigation boundaries.",
      },
    ],
  },
  {
    slug: "realtime-camera-streaming-cv",
    title: "Real-Time Camera Streaming & Vision Backend",
    shortLabel: "Video & Vision",
    category: "WebRTC · GStreamer · AWS Kinesis",
    period: "2023 – 2025",
    summary:
      "Low-latency live camera ingestion and computer-vision inference backend supporting indoor navigation for blind and low-vision users.",
    impactLine: "End-to-end live camera streaming into GPU CV inference",
    problem:
      "Assistive indoor navigation breaks immediately if camera frames stall or latency drifts. The system needed reliable live video ingestion from mobile cameras, clean stream handling, and fast inference delivery back to users.",
    whatIBuilt: [
      "Built the FastAPI and WebRTC streaming backend connecting mobile camera feeds to real-time computer-vision inference on Modal serverless GPUs.",
      "Implemented cloud live camera ingestion and processing pipelines using AWS Kinesis Video Streams and GStreamer.",
      "Contributed across the Flutter mobile navigation client and backend API contracts so frames, localization states, and guidance stay synchronized.",
    ],
    decisions: [
      {
        title: "WebRTC + GStreamer for transport and media control",
        detail:
          "Used WebRTC for low-latency mobile transport and GStreamer/Kinesis for reliable cloud ingestion and pipeline composition.",
      },
      {
        title: "Thin FastAPI control plane",
        detail:
          "Kept signaling, session state, and inference routing lightweight in Python/FastAPI so media paths stayed predictable under load.",
      },
      {
        title: "Serverless GPU inference isolation",
        detail:
          "Offloaded heavy vision compute to Modal so inference scaling stayed decoupled from web API workers.",
      },
    ],
    stack: [
      "FastAPI",
      "WebRTC",
      "GStreamer",
      "AWS Kinesis Video",
      "Modal",
      "Python",
      "Flutter",
    ],
    nodes: [
      {
        id: "mobile",
        label: "Mobile Cam",
        sublabel: "Flutter client",
        detail:
          "Streams live indoor camera frames from the user's phone with low latency.",
      },
      {
        id: "ingest",
        label: "WebRTC / KVS",
        sublabel: "Live transport",
        detail:
          "Handles real-time stream transport over WebRTC and cloud camera ingestion via AWS Kinesis Video Streams.",
      },
      {
        id: "pipeline",
        label: "GStreamer",
        sublabel: "FastAPI control",
        detail:
          "Decodes, frames, and routes stream payloads cleanly without blocking the FastAPI control layer.",
      },
      {
        id: "inference",
        label: "CV Inference",
        sublabel: "Modal GPUs",
        detail:
          "Runs indoor localization models on serverless GPUs and returns real-time navigation updates.",
      },
    ],
  },
  {
    slug: "ai-data-and-agent-workflows",
    title: "Production SaaS, LLM Extraction & Agent Systems",
    shortLabel: "Full-Stack & AI",
    category: "Django · Next.js · LLM Pipelines",
    period: "2022 – Present",
    summary:
      "Full-stack SaaS engineering, automated financial PDF/CSV reconciliation, schema-inferring LLM web crawlers, Whisper evaluation pipelines, and self-evolving agent setups.",
    impactLine: "Solo end-to-end ownership from schema to deployment",
    problem:
      "Small remote teams often struggle with brittle third-party scraping, messy financial documents, unmaintained SaaS backends, and repetitive workflows that fail silently in production.",
    whatIBuilt: [
      "Core full-stack engineering on multi-year production SaaS and CRM applications using Django/DRF, Next.js, TypeScript, PostgreSQL, Stripe billing, and Cloudflare Workers.",
      "Automated extraction and reconciliation pipelines turning brokerage statement PDFs and custodian CSV feeds into structured database records.",
      "Built a Playwright + Gemini Flash web crawler that infers and caches per-site HTML-to-schema mappings on first visit across scheduled 7-day cycles.",
      "Built a Whisper + LLM recruiting pipeline that transcribes interviewer recordings and ranks candidate fit against job descriptions, plus a Plasmo Chrome extension integrated with Chatwoot.",
      "Designed git-versioned self-evolving agent setups with persistent memory, error recall, and playbook evolution across runs.",
    ],
    decisions: [
      {
        title: "Infer schema once, cache per site",
        detail:
          "Using Gemini Flash only on first visit to infer CSS/DOM extraction schemas cut per-crawl LLM costs and kept recurring runs deterministic.",
      },
      {
        title: "Boring, verifiable data boundaries",
        detail:
          "Paired probabilistic LLM extraction with strict schema validation and PostgreSQL reconciliation so financial and recruiting data stays auditable.",
      },
      {
        title: "Containerized, portable deployments",
        detail:
          "Standardized Docker Compose, Cloudflare Workers, and Hetzner setups so small teams can run production infrastructure at predictable cost.",
      },
    ],
    stack: [
      "Django / DRF",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Playwright",
      "Gemini / OpenAI",
      "Whisper",
      "Cloudflare Workers",
      "Stripe",
      "Plasmo",
    ],
    nodes: [
      {
        id: "sources",
        label: "Raw Inputs",
        sublabel: "Web, PDF, Audio",
        detail:
          "Ingests live web pages via Playwright, brokerage PDFs/CSVs, and recorded interview audio.",
      },
      {
        id: "extract",
        label: "LLM / Whisper",
        sublabel: "Schema & speech",
        detail:
          "Infers per-site extraction schemas with Gemini Flash and transcribes/evaluates audio with Whisper.",
      },
      {
        id: "validate",
        label: "Reconcile",
        sublabel: "Django + Postgres",
        detail:
          "Validates, deduplicates, and persists structured records into PostgreSQL with Celery/Redis jobs.",
      },
      {
        id: "product",
        label: "Product UI",
        sublabel: "Next.js + Stripe",
        detail:
          "Serves production SaaS apps, billing, and Chrome extensions on Next.js, Cloudflare Workers, and Plasmo.",
      },
    ],
  },
];

export const STACK_GROUPS = [
  {
    area: "Video, Vision & GPU",
    items:
      "WebRTC, GStreamer, AWS Kinesis Video Streams, Modal (serverless GPUs), Whisper, OpenAI / Gemini APIs",
  },
  {
    area: "Backend & Data",
    items:
      "Python, FastAPI, Django, Django REST Framework, PostgreSQL, Redis, Celery, Playwright",
  },
  {
    area: "Frontend & Desktop",
    items:
      "TypeScript, React, Next.js, Tailwind CSS, TanStack Query, Rust, Tauri, Flutter, Plasmo",
  },
  {
    area: "Infrastructure",
    items:
      "Docker, AWS, Cloudflare Workers, Koyeb, Hetzner, Stripe (dj-stripe), GitHub Actions",
  },
];

export const EXPERIENCE = [
  {
    period: "2023 – Present",
    role: "AI Application Engineer",
    context: "Remote · Toronto, CA",
    note: "Serverless GPU inference (Modal), WebRTC/GStreamer video pipelines, Rust/Tauri desktop tools, production SaaS & CRM.",
  },
  {
    period: "2022 – 2024",
    role: "Founding Frontend Engineer",
    context: "Remote · Sydney, AU",
    note: "Led a 4-developer remote frontend team in React and TypeScript, setting architecture and code-review standards.",
  },
  {
    period: "2022 – 2023",
    role: "AI & Full-Stack Engineer",
    context: "Remote · EU & US",
    note: "LLM web crawlers (Playwright + Gemini Flash), Whisper recruiting pipelines, Django/Stripe migrations, Docker on Hetzner.",
  },
  {
    period: "2018 – 2022",
    role: "B.Tech Information Technology",
    context: "College of Engineering Guindy, Chennai",
    note: "Anna University.",
  },
];
