export interface ProofItem {
  metric: string;
  label: string;
  detail: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  brand: "Deepak.",
  name: "Jalumoori Deepak",
  role: "Full-Stack & Agentic AI Developer",
  summary:
    "Full-stack & Agentic AI developer building scalable APIs, RAG pipelines, and stateful workflows.",
  email: "deepakjalmoori@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/deepak-jalumoori/",
    github: "https://github.com/DeepakJalumoori",
  },
  education: {
    degree: "Bachelor of Science (Honours) in Data Science and Artificial Intelligence",
    years: "2023 – 2027",
    cgpa: "CGPA 8.1 / 10",
  },
  dsa: {
    count: "250+",
    headline: "Data Structures & Algorithms problems solved in C++",
    subline:
      "Across arrays, linked lists, stacks, queues, trees, graphs, and dynamic programming.",
    topics: [
      "Arrays",
      "Linked Lists",
      "Stacks",
      "Queues",
      "Trees",
      "Graphs",
      "Dynamic Programming",
    ],
  },
};

export const PROOF_ITEMS: ProofItem[] = [
  {
    metric: "4",
    label: "End-to-End Systems",
    detail: "APIs, RAG pipelines, real-time web & agentic workflows",
    href: "/projects",
  },
  {
    metric: "250+",
    label: "C++ DSA Problems",
    detail: "7 core algorithmic domains from trees to DP",
    href: "#credentials",
  },
  {
    metric: "8.1 / 10",
    label: "B.Sc (Hons) DS & AI",
    detail: "2023–2027 undergraduate honors track",
    href: "#credentials",
  },
  {
    metric: "8-Node",
    label: "LangGraph Workflow",
    detail: "Claim-grounded outreach with optimistic concurrency",
    href: "/projects/foundry",
  },
];

export const SKILL_MATRIX: SkillGroup[] = [
  {
    category: "languages",
    items: ["TypeScript", "JavaScript", "Python", "C++"],
  },
  {
    category: "backend & apis",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "API Design",
      "JWT Auth",
      "RBAC",
      "Swagger/OpenAPI",
      "Zod Validation",
    ],
  },
  {
    category: "ai & agentic",
    items: [
      "Agentic AI",
      "LangGraph",
      "RAG",
      "LLM Integration",
      "Groq SDK",
      "Prompt Design",
      "Evidence-Grounded Workflows",
      "PyMuPDF",
    ],
  },
  {
    category: "databases",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQLite",
      "SQLite FTS5",
      "Indexing",
      "Aggregation Pipelines",
      "Transactions",
    ],
  },
  {
    category: "frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    category: "cs & systems",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "OS",
      "Computer Networks",
      "Concurrency",
      "Race Condition Handling",
      "Docker",
      "Git",
      "GitHub",
    ],
  },
];

