export interface Project {
  id: string;
  title: string;
  badge: string;
  githubUrl: string;
  liveUrl?: string;
  tagline: string;
  problemApproach: string;
  architectureNodes: string[];
  keyDecisions: string[];
  stack: string[];
}

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: "doc-risk",
    title: "Document Risk Intelligence Platform",
    badge: "AI & COMPLIANCE BACKEND",
    githubUrl: "https://github.com/hitenBhurani07/ai-document-review-platform",
    tagline:
      "Hybrid NLP/LLM + deterministic rule engine for automated compliance flagging.",
    problemApproach:
      "Pure LLM document review hallucinates on strict compliance policies. Built a Python/FastAPI backend that uses LLMs strictly for structured clause extraction, then validates extracted entities against a deterministic rule engine for auditable risk scoring.",
    architectureNodes: [
      "Document Ingestion",
      "FastAPI Pipeline",
      "LLM Clause Extractor + Rule Engine",
      "Risk Score & Audit Flag",
    ],
    keyDecisions: [
      "Separated probabilistic extraction from deterministic validation to eliminate false-positive compliance approvals.",
      "Designed async FastAPI endpoints for non-blocking document processing.",
    ],
    stack: ["Python", "FastAPI", "NLP", "LLMs", "PostgreSQL"],
  },
  {
    id: "business-analytics",
    title: "Business Analytics Dashboard",
    badge: "FULL-STACK MERN • INVICTUS FINALIST",
    githubUrl:
      "https://github.com/hitenBhurani07/Business-Analytics-Dashboard-SR-42-Invictus",
    tagline:
      "Real-time executive telemetry and KPI analytics platform built for the Invictus Hackathon.",
    problemApproach:
      "Engineered a full-stack MERN analytics suite that transforms raw operational datasets into interactive revenue, cohort, and trend visualizations with sub-second filtering and role-based views.",
    architectureNodes: [
      "React Telemetry UI",
      "Node.js / Express API",
      "Aggregation Pipeline",
      "MongoDB Analytics Store",
    ],
    keyDecisions: [
      "Pushed heavy metric aggregations to MongoDB pipelines instead of client-side JavaScript to keep UI rendering at 60fps.",
      "Modularized chart components for instant cross-filtering across KPIs.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Recharts"],
  },
  {
    id: "femcare",
    title: "FemCare",
    badge: "SOLO-BUILT MOBILE SYSTEM",
    githubUrl: "https://github.com/hitenBhurani07/menstrual_tracker",
    tagline:
      "Offline-first native Android health platform engineered independently end-to-end.",
    problemApproach:
      "Architected a reliable health tracker that never blocks on network connectivity. Uses Room SQLite as the single source of truth, WorkManager for background Firebase sync, MPAndroidChart for analytics, and OpenStreetMap/Overpass API for clinic discovery.",
    architectureNodes: [
      "Android UI (Java)",
      "Room SQLite (Local-First)",
      "WorkManager Background Sync",
      "Firebase + OpenStreetMap API",
    ],
    keyDecisions: [
      "Adopted offline-first Room persistence so core tracking works seamlessly with zero signal.",
      "Integrated OpenStreetMap/Overpass API instead of paid Maps SDKs to keep location queries zero-cost.",
    ],
    stack: [
      "Java",
      "Android SDK",
      "Room SQLite",
      "WorkManager",
      "Firebase",
      "OpenStreetMap",
    ],
  },
];
