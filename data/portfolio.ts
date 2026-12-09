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
  role: "Backend & Systems Software Engineer",
  domain: "https://manthanmoharana.click",
  email: "manthanmoharana03583@gmail.com",
  github: "https://github.com/Manthan03583",
  linkedin: "https://www.linkedin.com/in/manthanmoharana",
  resumePath: "/resume.html",
  badge: "Open to Remote Backend & AI Engineering Roles · India (CET Overlap Ready)",
} as const;

export const HERO_COPY = {
  headlinePrefix: "Manthan Moharana",
  headlineAccent: "Backend & Systems Software Engineer",
  summary:
    "Backend Software Engineer specializing in Python, SQL, REST APIs, relational data modeling, and LLM-powered document pipelines. Focused on shipping reliable, tested backend services end to end, from asynchronous FastAPI architecture and PostgreSQL schemas to Dockerized CI/CD deployments.",
  coreStack: [
    "Python",
    "FastAPI",
    "SQL",
    "PostgreSQL",
    "Asyncpg",
    "LangChain",
    "Docker",
    "Pytest",
  ],
} as const;

export const ABOUT_COPY = {
  eyebrow: "Engineering Profile",
  heading: "Backend Architecture & Execution",
  paragraph:
    "Focused on clean backend architecture, practical debugging, and automated testing. Strong algorithmic fundamentals (Google Foobar Challenge Level 2 and HackerRank Python Gold Badge) applied to asynchronous Python/FastAPI services, relational PostgreSQL data layers, process-isolated AI document pipelines, and automated CI/CD workflows.",
  credentials: [
    {
      label: "01 / RUNTIME & APIS",
      title: "Async Backend Core",
      items: [
        "Python (asyncio) & FastAPI",
        "REST APIs & Pydantic Validation",
        "JWT / OAuth2 Authentication",
        "TypeScript & Next.js Integration",
      ],
    },
    {
      label: "02 / DATA & AI PIPELINES",
      title: "Relational Data & RAG",
      items: [
        "SQL & Relational Data Modeling",
        "PostgreSQL, SQLAlchemy Async & asyncpg",
        "LLM APIs, LangChain & ChromaDB",
        "ProcessPoolExecutor Offloading",
      ],
    },
    {
      label: "03 / VERIFICATION & OPS",
      title: "CI/CD & Production Delivery",
      items: [
        "Multi-Stage Docker Builds & Linux",
        "GitHub Actions CI/CD & AWS EC2",
        "Pytest Automated Test Suites",
        "Google Foobar L2 · HackerRank Python Gold",
      ],
    },
  ] satisfies CredentialGroup[],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "async-relational-platform-backend",
    category: "ASYNC INFRASTRUCTURE",
    title: "Asynchronous Relational Platform Backend",
    stack: [
      "Python",
      "FastAPI",
      "SQL",
      "PostgreSQL",
      "Asyncpg",
      "Docker",
      "GitHub Actions",
    ],
    architecture:
      "Designed a normalized PostgreSQL relational schema and non-blocking data-access layer using SQLAlchemy async session pooling and asyncpg. Implemented JWT/OAuth2 authentication, Pydantic request validation, multi-stage Docker builds, and automated GitHub Actions CI/CD deployment to AWS EC2.",
    highlights: [
      "Normalized PostgreSQL relational schema paired with non-blocking I/O via SQLAlchemy async session pooling and asyncpg.",
      "JWT/OAuth2 authentication boundaries and strict Pydantic request/response validation.",
      "Multi-stage Docker builds with automated GitHub Actions CI/CD deployment to AWS EC2.",
    ],
    githubUrl: "https://github.com/Manthan03583/socialmedia-backend",
  },
  {
    id: "process-isolated-rag-pipeline",
    category: "AI DOCUMENT PIPELINE",
    title: "Process-Isolated Semantic RAG & Document Pipeline",
    stack: [
      "Python",
      "FastAPI",
      "LLM APIs",
      "LangChain",
      "ChromaDB",
      "Pytest",
    ],
    architecture:
      "Built an asynchronous Retrieval-Augmented Generation (RAG) API for multi-document ingestion, chunking, vector indexing, and conversational context retrieval. Offloaded CPU-bound PDF parsing and document splitting onto an isolated ProcessPoolExecutor to prevent FastAPI event-loop blocking under concurrent requests, validated with pytest.",
    highlights: [
      "Asynchronous RAG API supporting multi-document ingestion, chunking, vector indexing, and conversational context retrieval.",
      "Offloaded CPU-bound PDF parsing and document splitting onto an isolated ProcessPoolExecutor to avoid blocking the FastAPI event loop under concurrent load.",
      "Automated verification and regression test coverage validated with pytest.",
    ],
    githubUrl: "https://github.com/Manthan03583/rag-pdf-chatbot",
  },
];
