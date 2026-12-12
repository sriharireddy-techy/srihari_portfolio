export type ProjectCategory =
  | "AI & ML"
  | "Backend & Systems"
  | "Full Stack & Tools";

export interface ProjectItem {
  number: string;
  name: string;
  subtitle?: string;
  category: string;
  filterGroup: ProjectCategory;
  status: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  note?: string;
}

export interface SkillGroup {
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export const PROFILE = {
  fullName: "Gadi Srihari Reddy",
  firstName: "Gadi Srihari",
  lastName: "Reddy",
  shortMark: "GSR",
  roleLine: "Backend Engineer · Applied AI · CS @ VIT (8.83 CGPA)",
  headlineBio:
    "Computer Science undergraduate at VIT specializing in Information Security, " +
    "focused on backend engineering, distributed reliability, and AI-powered applications.",
  aboutGreeting: "Hi there!",
  aboutLead:
    "I build backend systems, applied AI pipelines, and full-stack tools — " +
    "from concurrent payment engines and SDN traffic slicers to edge NLP " +
    "models and SQL analyzers.",
  aboutParagraphs: [
    "Right now I’m pursuing my B.Tech in Computer Science and Engineering " +
      "(Information Security) at Vellore Institute of Technology (8.83 CGPA), " +
      "focusing on Python, FastAPI, PostgreSQL/Oracle databases, and machine learning.",
    "I like taking messy systems problems from architecture to tested code — " +
      "whether that means preventing bufferbloat in software-defined networks, " +
      "enforcing double-entry ledger integrity, or running quantized transformers offline.",
  ],
  location: "Vellore, India",
  email: "sriharireddygadi@gmail.com",
  githubUrl: "https://github.com/sriharireddy-techy",
  linkedinUrl: "https://www.linkedin.com/in/srihari-reddy-gadi/",
  xUrl: "https://x.com/Srihari_014",
  discordUrl: "https://discord.gg/UQNqBtvEN",
  photoPath: "/profile.jpg",
  resumePath: "/resume.pdf",
};

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    name: "AI-Safe-Dynamic-Slicing",
    subtitle: "SLA-Preserving SDN Network Slicing",
    category: "AI Networking · SDN · Simulation",
    filterGroup: "AI & ML",
    status: "Completed · 154 Pytest Cases Passing",
    description:
      "AI-driven dynamic network slicing engine for 5G/6G Software-Defined Networks " +
      "that prevents eMBB bufferbloat from degrading mission-critical URLLC latency " +
      "on shared bottleneck links.",
    stack: [
      "Python",
      "Ryu 4.34",
      "OpenFlow 1.3",
      "Mininet",
      "Streamlit",
      "pytest",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/AI-Safe-Dynamic-Slicing",
  },
  {
    number: "02",
    name: "AI-Powered Banking Call Intelligence",
    subtitle: "DCM Call Audit & Feedback Platform",
    category: "AI · Backend · Full Stack",
    filterGroup: "Full Stack & Tools",
    status: "Completed Full-Stack Platform",
    description:
      "Privacy-first call quality auditing platform with Whisper transcription, " +
      "Llama/Groq CSAT and sentiment scoring, dynamic questionnaire builders, " +
      "and JWT-protected binary audio streaming.",
    stack: [
      "FastAPI",
      "React",
      "PostgreSQL",
      "Whisper",
      "WaveSurfer.js",
      "JWT",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/Financial-Audio",
  },
  {
    number: "03",
    name: "Concurrent Payment Reconciliation Engine",
    subtitle: "Oracle 26ai · Double-Entry Ledger",
    category: "Backend · DBMS · Concurrency",
    filterGroup: "Backend & Systems",
    status: "Completed DBMS Engineering Project",
    description:
      "Concurrent payment transaction and financial reconciliation system featuring " +
      "atomic commits, double-entry DR/CR ledger checks, row-level locking, " +
      "unique idempotency keys, and gateway settlement diffing.",
    stack: [
      "FastAPI",
      "Oracle 26ai",
      "python-oracledb",
      "SQL",
      "Chart.js",
      "pytest",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/payment-reconciliation-engine",
  },
  {
    number: "04",
    name: "QueryForge",
    subtitle: "Standard-Library Python SQL Analyzer",
    category: "Compiler Design · Developer Tools",
    filterGroup: "Full Stack & Tools",
    status: "Completed · CLI & Interactive Web UI",
    description:
      "Zero-dependency SQL analyzer for SELECT queries that performs lexical scanning, " +
      "recursive parsing into a parse tree and AST, schema validation, " +
      "code-smell detection, formatting, and complexity scoring.",
    stack: [
      "Python",
      "Compiler Design",
      "AST",
      "SQL",
      "HTTP Server",
      "HTML/CSS",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/Sql_Query_Forge",
  },
  {
    number: "05",
    name: "AgriSummarize AI",
    subtitle: "Edge Transformer for Agricultural Literature",
    category: "Applied NLP · Edge AI",
    filterGroup: "AI & ML",
    status: "Completed · 100% Offline Edge Inference",
    description:
      "Lightweight INT8 dynamically quantized Transformer pipeline for abstractive " +
      "summarization of Indian ICAR and agricultural advisories completely offline " +
      "on edge devices without cloud APIs.",
    stack: [
      "Python",
      "PyTorch",
      "HuggingFace",
      "INT8 Quantization",
      "Streamlit",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/proj-1",
  },
  {
    number: "06",
    name: "Agentic Revenue Recovery System",
    subtitle: "Intelligent Payment Failure Recovery",
    category: "Agentic AI · Backend",
    filterGroup: "Backend & Systems",
    status: "Active Backend Implementation",
    description:
      "Agentic AI backend service for analyzing failed payment intents and " +
      "orchestrating automated recovery workflows with policy guardrails, " +
      "state machines, and real-time event streaming.",
    stack: [
      "FastAPI",
      "SQLAlchemy",
      "Google GenAI",
      "Razorpay",
      "WebSockets",
      "pytest",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/revenue_recovery_system",
  },
  {
    number: "07",
    name: "Predictive Memory Optimizer",
    subtitle: "OS Resource & Pressure Trend Engine",
    category: "Operating Systems · Telemetry",
    filterGroup: "Backend & Systems",
    status: "Completed OS Systems Project",
    description:
      "Modular OS resource-monitoring and prediction engine that tracks live " +
      "process memory footprints, flags abnormal growth, scores process impact, " +
      "and forecasts memory saturation windows.",
    stack: [
      "Python",
      "OS Telemetry",
      "Time-Series Analysis",
      "Resource Management",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/predictive-memory-optimizer",
  },
  {
    number: "08",
    name: "openPumta",
    subtitle: "Focus, Habit & AI Reflection Platform",
    category: "Full Stack · Productivity",
    filterGroup: "Full Stack & Tools",
    status: "Live Deployment · Open Source",
    description:
      "Open-source productivity workspace combining subject-wise Pomodoro focus " +
      "tracking, habit analytics, downloadable user stats, and an AI assistant " +
      "to help learners stay consistent.",
    stack: [
      "TypeScript",
      "Next.js",
      "Express",
      "Prisma",
      "Tailwind CSS",
    ],
    repoUrl: "https://github.com/sriharireddy-techy/openPumta",
    liveUrl: "https://open-pumta.vercel.app",
  },
  {
    number: "09",
    name: "Urban Mobility Vision",
    subtitle: "Traffic Detection & Annotation Pipeline",
    category: "Computer Vision · Hackathon",
    filterGroup: "AI & ML",
    status: "Hackathon — Phase 2 Selection",
    description:
      "Traffic-image annotation workflow and YOLOv11 object-detection training " +
      "pipeline built for an urban mobility hackathon challenge.",
    stack: [
      "Python",
      "YOLOv11",
      "Computer Vision",
    ],
    note:
      "Private/team hackathon repo — public repository link can be attached once published.",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    number: "01",
    title: "Languages",
    summary: "Systems, backend, scripting & web foundations",
    items: [
      "Python",
      "C++",
      "C",
      "TypeScript",
      "JavaScript",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    number: "02",
    title: "Backend & Databases",
    summary: "REST APIs, concurrency, relational schemas & auth",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "Oracle 26ai",
      "SQLAlchemy",
      "Prisma",
      "Swagger / OpenAPI",
      "JWT Auth",
    ],
  },
  {
    number: "03",
    title: "AI, ML & Vision",
    summary: "Deep learning, NLP edge inference & agentic workflows",
    items: [
      "PyTorch",
      "Transformers",
      "scikit-learn",
      "YOLOv11",
      "Whisper",
      "Google GenAI",
      "Pandas",
      "NumPy",
    ],
  },
  {
    number: "04",
    title: "Frontend & Visualization",
    summary: "Interactive web apps, dashboards & audio tooling",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Streamlit",
      "WaveSurfer.js",
      "Framer Motion",
    ],
  },
  {
    number: "05",
    title: "Core CS & Security",
    summary: "Academic specialization & problem-solving fundamentals",
    items: [
      "DSA (C++)",
      "Operating Systems",
      "Computer Networks (SDN / OpenFlow)",
      "Information Security",
      "DBMS & Transactions",
      "Compiler Design",
    ],
  },
  {
    number: "06",
    title: "Tooling & Testing",
    summary: "Version control, containers & automated verification",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "pytest",
      "Mininet",
      "VS Code",
    ],
  },
];

export const FOCUS_AREAS = [
  {
    title: "Scalable Backend & Data Integrity",
    description:
      "Designing concurrent FastAPI services, idempotent transaction pipelines, " +
      "double-entry ledgers, and reliable PostgreSQL/Oracle architectures.",
  },
  {
    title: "Applied AI & Edge Reliability",
    description:
      "Shipping quantized Transformers, agentic recovery systems, speech/LLM " +
      "evaluation pipelines, and SLA-aware ML guardrails.",
  },
  {
    title: "Security & Systems Engineering",
    description:
      "Applying Information Security principles, JWT isolation, OS memory " +
      "telemetry, and SDN traffic slicing with automated test suites.",
  },
];
