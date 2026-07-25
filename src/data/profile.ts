export const profile = {
  name: "Akash Sarangi",
  codename: "ROXEN",
  location: "Bengaluru, India",
  phone: "+91 8088474812",
  email: "akashsarangi.official@gmail.com",
  github: "https://github.com/Roxen-AS",
  // TODO: paste Akash's actual LinkedIn profile URL here (not present in the source resume/GitHub)
  linkedin: "https://www.linkedin.com/in/sarangi-akash/",
  tagline: "Backend & Infra Engineer — AI/ML Pipelines & Cloud-Native Systems",
  summary:
    "Computer Science undergraduate (B.Tech, 2027) who turns real business problems into working technical solutions. Combines enterprise R&D experience with hands-on client delivery and cross-functional leadership in student technical bodies. Comfortable gathering requirements, collaborating across teams, and translating emerging technology — AI/LLMs, cloud, and automation — into measurable outcomes, including a cloud-cost optimization system targeting 20-35% savings.",
  rank: {
    level: 7,
    title: "Field Operative — Backend & Infra Division",
    xp: 7250,
    xpToNext: 10000,
  },
};

export type MissionStatus = "active" | "completed" | "ongoing";

export interface Mission {
  id: string;
  org: string;
  role: string;
  period: string;
  status: MissionStatus;
  briefing: string;
  objectives: string[];
}

export const missions: Mission[] = [
  {
    id: "samsung",
    org: "Samsung R&D Institute India",
    role: "Research Intern, Backend Developer",
    period: "Nov 2025 – Jun 2026",
    status: "completed",
    briefing:
      "Embedded in an enterprise R&D unit, building an AI agent that hunted for cloud-cost savings across compute, storage, and networking.",
    objectives: [
      "Contributed to an enterprise R&D initiative building an AI agent that generates cloud-cost optimization recommendations across compute, storage, and networking — targeting a 20-35% reduction in cloud spend.",
      "Unified multi-source operational data (usage logs, billing APIs, system metrics) into a single processing pipeline, improving throughput ~40% and turning fragmented data into decision-ready inputs.",
      "Paired AI/LLM techniques with rule-based logic to lift recommendation accuracy ~60% over baseline, converting raw usage data into clear, actionable guidance for stakeholders.",
      "Shipped real-time decision APIs with built-in validation and rollback safeguards, deployed on Docker/Kubernetes and sustaining 10K+ workload requests/day.",
    ],
  },
  {
    id: "ecosight",
    org: "Ecosight Technologies Pvt. Ltd.",
    role: "Full-Stack Software Developer Intern",
    period: "Apr 2025 – Oct 2025",
    status: "completed",
    briefing:
      "Built AI-driven OCR modules and scalable backend services, then containerized and shipped them.",
    objectives: [
      "Built AI-driven OCR modules for PDF parsing and image-detection workflows.",
      "Designed scalable backend services with modular APIs and ETL processes.",
      "Improved inference latency and throughput through targeted debugging and optimization.",
      "Containerized services with Docker and assisted deployments on AWS / GCP.",
    ],
  },
  {
    id: "freelance",
    org: "Freelance — incl. ModernTechPitStop",
    role: "Full-Stack Developer",
    period: "2024 – 2025",
    status: "completed",
    briefing:
      "Sole point of contact for two live clients — a fashion label and a pet-care startup — from requirements to launch.",
    objectives: [
      "Worked directly with clients — a fashion label and a pet-care startup — to scope requirements and deliver production e-commerce storefronts plus a cross-platform mobile app, end to end.",
      "Owned the full delivery cycle as sole point of contact, from understanding client needs through build and launch, balancing quality against real-world deadlines.",
      "Rebuilt backend workflows and redesigned UI/UX for faster user journeys; improved SEO, caching, and Lighthouse scores.",
      "Secured APIs with OWASP-aligned practices, authentication, and input sanitization; automated Docker-based deployment for reliable releases.",
    ],
  },
];

export type CaseFilePriority = "primary" | "side";

export interface CaseFile {
  id: string;
  codename: string;
  title: string;
  status: "ONGOING" | "DEPLOYED" | "ACTIVE";
  priority: CaseFilePriority;
  period: string;
  threatLevel: number; // 1-5, doubles as "difficulty"
  briefing: string;
  intel: string[];
  tags: string[];
  repo?: string;
  liveUrl?: string;
}

export const caseFiles: CaseFile[] = [
  {
    id: "adhikaar",
    codename: "CASE FILE // ADHIKAAR",
    title: "Adhikaar.AI — Judicial Intelligence Layer",
    status: "ONGOING",
    priority: "primary",
    period: "Ongoing",
    threatLevel: 5,
    briefing:
      "India's judicial intelligence layer: turning crores of fragmented, PDF-locked court judgments into a machine-readable, explainable case-intelligence graph.",
    intel: [
      "Structures unstructured Indian court judgments into a machine-readable case-intelligence graph.",
      "Enables similar-case discovery, precedent mapping, and trend analysis with full audit trails.",
      "Built for multilingual support across India's fragmented judicial data landscape.",
      "Not a chatbot, not a search engine — a sovereign, explainable AI system for the judiciary.",
    ],
    tags: ["AI/LLM", "Knowledge Graphs", "NLP", "Public Infra"],
    repo: "https://github.com/Roxen-AS/AdhikaarAI",
  },
  {
    id: "vaani",
    codename: "CASE FILE // VAANI",
    title: "VAANI — AI-Powered Desktop Voice Assistant",
    status: "ACTIVE",
    priority: "primary",
    period: "Jun 2025 – Present",
    threatLevel: 4,
    briefing:
      "A self-driven exploration of applied AI: a voice-controlled desktop assistant fusing speech recognition, TTS, and LLMs.",
    intel: [
      "97% wake-word accuracy across real-world testing conditions.",
      "Executes 40+ real-time voice commands end to end.",
      "Integrates speech recognition, text-to-speech, and LLM reasoning into one pipeline.",
    ],
    tags: ["Speech AI", "LLMs", "Desktop"],
  },
  {
    id: "stratosproof",
    codename: "CASE FILE // STRATOSPROOF",
    title: "StratosProof — Cross-Rollup Verification Protocol",
    status: "ACTIVE",
    priority: "primary",
    period: "2025",
    threatLevel: 5,
    briefing:
      "A Universal Receipt Layer: trustless, cryptographically verifiable receipts for every L2 → L3 rollup interaction.",
    intel: [
      "Cross-rollup proof API gives verifiable receipts of L2 → L3 interactions.",
      "Anchors Merkle roots on-chain for auditable, tamper-evident event history.",
      "Solves rollup UX's critical flaw: no cryptographic evidence of user intent when bridges, swaps, or governance actions go wrong.",
      "Optimized for correctness and verifiability at low gas overhead.",
    ],
    tags: ["Blockchain", "TypeScript", "Arbitrum L2/L3", "Cryptography"],
    repo: "https://github.com/Roxen-AS/StratosProof",
  },
  {
    id: "twinsight",
    codename: "CASE FILE // TWINSIGHT",
    title: "TwinSight — AI Digital Twin for 5G Networks",
    status: "DEPLOYED",
    priority: "primary",
    period: "2025",
    threatLevel: 5,
    briefing:
      "Enterprise-grade NOC intelligence platform (built for L&T Techgium): a self-healing digital twin for autonomous 5G/6G network management.",
    intel: [
      "Real-time KPIs, traffic charts, health radar, and AI-driven recommendations on a live dashboard.",
      "NSI/NSSI network-slice lifecycle management across eMBB, URLLC, mMTC, V2X, and NTN.",
      "Security SOC module: DDoS detection, threat intelligence, and a global attack map.",
      "Live SVG network topology with animated digital-twin simulation and autonomous AI control mode.",
    ],
    tags: ["Digital Twin", "AI/Anomaly Detection", "5G/6G", "Full-Stack"],
    repo: "https://github.com/Roxen-AS/TwinSight",
  },
  {
    id: "lexora",
    codename: "CASE FILE // LEXORA",
    title: "Lexora — PDF → Markdown ETL Pipeline",
    status: "DEPLOYED",
    priority: "side",
    period: "2025",
    threatLevel: 3,
    briefing:
      "A high-performance pipeline that converts messy PDFs into clean, structured Markdown using a stack of specialized models.",
    intel: [
      "Text blocks via EasyOCR, tables via pdfplumber, figures via TF-ID-large.",
      "Extracts hyperlinks and metadata via PyMuPDF for full-fidelity conversion.",
      "Built for accuracy, modularity, and speed on large-scale document archives.",
    ],
    tags: ["Python", "OCR", "ETL"],
    repo: "https://github.com/Roxen-AS/Lexora",
  },
  {
    id: "gravitas",
    codename: "CASE FILE // GRAVITAS",
    title: "Gravitas — Decision Accountability Engine",
    status: "ACTIVE",
    priority: "side",
    period: "2026",
    threatLevel: 4,
    briefing:
      "Every engineering decision has a cost. Gravitas shows the receipt — tracking why architectural choices were made and what they cost over time.",
    intel: [
      "Treats architectural decisions as first-class, trackable entities.",
      "Tracks cognitive, operational, and financial cost of engineering choices over time.",
      "Answers 'what would have happened if we'd chosen differently' — not just what shipped.",
    ],
    tags: ["TypeScript", "DevTools", "Systems Design"],
    repo: "https://github.com/Roxen-AS/Gravitas",
  },
  {
    id: "codeswitch",
    codename: "CASE FILE // CODESWITCH",
    title: "CodeSwitch AI — Repo → Learning Roadmap",
    status: "DEPLOYED",
    priority: "side",
    period: "2026",
    threatLevel: 3,
    briefing:
      "Turns any public GitHub repository into a structured, beginner-friendly learning roadmap.",
    intel: [
      "Analyzes repository metadata and architecture to auto-generate onboarding guides.",
      "Cuts onboarding time for unfamiliar codebases and boosts open-source contribution.",
    ],
    tags: ["AI Tooling", "Developer Productivity"],
    repo: "https://github.com/Roxen-AS/CodeSwitchAI",
  },
  {
    id: "svgenius",
    codename: "CASE FILE // SVGENIUS",
    title: "SVGenius — Image → SVG via StarVector",
    status: "DEPLOYED",
    priority: "side",
    period: "2025",
    threatLevel: 3,
    briefing:
      "A full-stack app that converts raster images into clean SVG code using the StarVector model, via an async GraphQL pipeline.",
    intel: [
      "GraphQL API (Python) handles image submission and async SVG-result retrieval.",
      "React frontend with upload, live feedback, and result preview.",
      "Tuned for icons, logos, and technical diagrams — StarVector's strong suit.",
    ],
    tags: ["React", "GraphQL", "Computer Vision"],
    repo: "https://github.com/Roxen-AS/SVGenius",
  },
  {
    id: "hashcrack",
    codename: "CASE FILE // HASHCRACK",
    title: "HashCrack v4.0 — Hash Intelligence Toolkit",
    status: "DEPLOYED",
    priority: "side",
    period: "2026",
    threatLevel: 2,
    briefing:
      "\"Why crack hashes when you can blast them?\" — a multi-API cascade hash identifier and cracker with AI-powered SRE analysis.",
    intel: [
      "Auto-identifies MD5, SHA family, NTLM, BCRYPT and more with entropy/security scoring.",
      "Multi-API cascade cracking, batch mode, drag-and-drop file mode, configurable thread count.",
      "Claude-powered analysis of session results — attack patterns, remediation guidance.",
    ],
    tags: ["Security", "Automation", "AI Analysis"],
    repo: "https://github.com/Roxen-AS/hashcrack",
    liveUrl: "https://hashcrack-livid.vercel.app/",
  },
];

export interface SkillNode {
  category: string;
  glyph: string;
  level: number; // 1-100, proficiency
  skills: string[];
}

export const skillTree: SkillNode[] = [
  { category: "Languages", glyph: "λ", level: 88, skills: ["C++", "Python", "Java", "C", "JavaScript", "TypeScript", "Kotlin"] },
  { category: "Backend & AI", glyph: "⚙", level: 92, skills: ["Node.js", "REST APIs", "Microservices", "LLM Pipelines", "MCP", "FastAPI", "Django", "Spring Boot"] },
  { category: "Web & Mobile", glyph: "◈", level: 78, skills: ["React", "Next.js", "Angular", "HTML/CSS", "PHP", "Flutter"] },
  { category: "DevOps & Cloud", glyph: "☁", level: 82, skills: ["Docker", "Kubernetes", "Git", "Linux/Unix", "AWS", "GCP", "Azure", "CI/CD"] },
  { category: "Databases", glyph: "▤", level: 75, skills: ["MySQL", "MongoDB", "SQL", "GraphQL"] },
  { category: "Core CS", glyph: "∴", level: 85, skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

export interface Commendation {
  id: string;
  title: string;
  detail: string;
  rank: "gold" | "silver" | "bronze" | "citation";
}

export const commendations: Commendation[] = [
  { id: "codex", title: "2nd Place — Codex CP Contest", detail: "Competitive programming, ranked field-wide.", rank: "silver" },
  { id: "caseclash", title: "3rd Place — Case Clash", detail: "Coding Ninjas × ITER inter-collegiate contest.", rank: "bronze" },
  { id: "ideathon", title: "Top 10 — SOA Ideathon", detail: "Smart India Hackathon qualifier round.", rank: "citation" },
  { id: "webmaster", title: "Technical Lead / Webmaster", detail: "IEEE SOA Student Branch & IEEE Computer Society.", rank: "gold" },
  { id: "cloudsavings", title: "20-35% Cloud Cost Reduction", detail: "Shipped AI recommendation engine at Samsung R&D.", rank: "gold" },
  { id: "wakeword", title: "97% Wake-Word Accuracy", detail: "VAANI voice assistant, real-world conditions.", rank: "silver" },
  { id: "throughput", title: "10K+ Requests/Day Sustained", detail: "Real-time decision APIs on Docker/Kubernetes.", rank: "gold" },
];

export const education = {
  institution: "Institute of Technical Education and Research (ITER), SOA University",
  location: "Bhubaneswar, Odisha",
  degree: "B.Tech, Computer Science and Engineering",
  period: "Expected 2027",
  cgpa: "7.5 / 10",
};
