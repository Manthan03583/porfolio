export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  stack: string[];
  architecture: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface CredentialGroup {
  label: string;
  title: string;
  items: string[];
}

export const SITE_CONFIG = {
  name: "Manthan Moharana",
  role: "Systems & Backend Software Engineer",
  domain: "https://manthanmoharana.click",
  email: "manthanmoharana03583@gmail.com",
  github: "https://github.com/Manthan03583",
  linkedin: "https://www.linkedin.com/in/manthanmoharana",
  resumePath: "/resume.html",
  badge: "Founding Software Engineer · GarageBy Technologies (STPI / MeitY Pre-Incubated)",
} as const;

export const HERO_COPY = {
  headlinePrefix: "Manthan Moharana",
  headlineAccent: "Systems & Backend Software Engineer",
  summary:
    "Specialized in building high-throughput asynchronous backend systems, low-latency API architectures, and concurrent data pipelines. Currently architecting secure, zero-egress edge telemetry software frameworks as the Founding Software Engineer at GarageBy Technologies (STPI / MeitY Pre-Incubated).",
  coreStack: [
    "Python",
    "FastAPI",
    "Redis",
    "Celery",
    "PostgreSQL",
    "Asyncpg",
    "Docker",
    "Pytest",
  ],
} as const;

export const ABOUT_COPY = {
  eyebrow: "Engineering Profile",
  heading: "Architectural Rigor & Execution",
  paragraph:
    "Driven by algorithmic execution and architectural rigor. Proven problem-solving foundations through clearing the Google Foobar Challenge (Level 2) and holding a HackerRank Python Gold Badge. Specialized in building defensive, thread-safe backends using Python (FastAPI), optimizing high-concurrency memory arrays via Redis, and engineering automated continuous delivery pipelines.",
  credentials: [
    {
      label: "01 / RUNTIME & APIS",
      title: "Async Backend Core",
      items: [
        "Python (Asyncio) & FastAPI",
        "SQLAlchemy Async Session Pooling",
        "JWT / OAuth2 Cryptographic Auth",
        "TypeScript & Next.js Integration",
      ],
    },
    {
      label: "02 / CONCURRENCY & DATA",
      title: "Queues, Caching & Vector Search",
      items: [
        "Redis In-Memory Lua Scripts",
        "Celery Distributed Task Queues",
        "PostgreSQL & Asyncpg Drivers",
        "ProcessPoolExecutor & ChromaDB",
      ],
    },
    {
      label: "03 / VERIFICATION & OPS",
      title: "CI/CD & Algorithmic Proof",
      items: [
        "Multi-Stage Docker Builds",
        "GitHub Actions CI/CD Workflows",
        "Pytest Automated Test Suites",
        "Google Foobar L2 · HackerRank Python Gold",
      ],
    },
  ] satisfies CredentialGroup[],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "distributed-qa-routing-engine",
    category: "DISTRIBUTED SYSTEMS",
    title: "High-Throughput Distributed Q&A Routing Engine",
    stack: ["Python", "FastAPI", "Redis", "Celery", "Docker", "Pytest"],
    architecture:
      "Built an asynchronous query processing engine using connection pooling and Celery task queues. Implemented an atomic Token-Bucket rate limiter via in-memory Redis Lua scripts to eliminate race conditions under concurrent load. Fully validated with an automated test suite.",
    highlights: [
      "Atomic Token-Bucket rate limiting executed in-memory via Redis Lua scripts to prevent concurrent check-then-set race conditions.",
      "Asynchronous query routing backed by connection pooling and decoupled Celery worker queues.",
      "Containerized runtime and end-to-end automated regression coverage via Pytest.",
    ],
    githubUrl: "https://github.com/Manthan03583",
  },
  {
    id: "async-relational-platform-backend",
    category: "ASYNC INFRASTRUCTURE",
    title: "Asynchronous Relational Platform Backend",
    stack: ["Python", "FastAPI", "PostgreSQL", "Asyncpg", "Docker", "GitHub Actions"],
    architecture:
      "Engineered a non-blocking relational database infrastructure layer utilizing modern SQLAlchemy async session pooling. Implemented strict cryptographic JWT/OAuth2 authentication parameters and wired a multi-stage Docker build pipeline managed by automated GitHub Actions CI/CD workflows.",
    highlights: [
      "Non-blocking PostgreSQL I/O layer powered by Asyncpg and SQLAlchemy async session lifecycle management.",
      "Strict cryptographic JWT / OAuth2 authentication boundaries and role validation.",
      "Multi-stage Docker image builds automated via GitHub Actions CI/CD workflows.",
    ],
    githubUrl: "https://github.com/Manthan03583/socialmedia-backend",
    liveUrl: "https://fastapi.dev.manthanmoharana.click/docs",
    liveLabel: "OpenAPI Docs",
  },
  {
    id: "process-isolated-rag-engine",
    category: "CONCURRENT AI PIPELINE",
    title: "Advanced Process-Isolated Semantic RAG Engine",
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Pytest"],
    architecture:
      "Architected a high-performance Retrieval-Augmented Generation pipeline. Solved main-thread blocking overhead by offloading CPU-heavy document parsing and text-splitting algorithms onto an isolated process pool executor, maintaining sub-millisecond API event loop latency.",
    highlights: [
      "Offloaded CPU-bound PDF parsing and chunking to ProcessPoolExecutor to protect the ASGI event loop.",
      "Vector indexing and conversational context retrieval backed by LangChain and ChromaDB.",
      "Deterministic behavioral verification via automated Pytest test suites.",
    ],
    githubUrl: "https://github.com/Manthan03583/rag-pdf-chatbot",
  },
];
