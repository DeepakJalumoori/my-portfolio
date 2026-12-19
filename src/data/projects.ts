export type ProjectSlug = "foundry" | "evently" | "decisiontrace" | "devtinder";

export interface ProjectEntry {
  slug: ProjectSlug;
  index: string;
  title: string;
  subtitle: string;
  category: "agentic-ai" | "backend" | "full-stack";
  problem: string;
  outcome: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  highlights: string[];
  architectureNotes: {
    label: string;
    detail: string;
  }[];
  referencePattern: {
    title: string;
    language: string;
    note: string;
    code: string;
  };
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "foundry",
    index: "01",
    title: "Foundry",
    subtitle: "AI Startup Discovery & Outreach Workspace",
    category: "agentic-ai",
    problem:
      "Cold founder outreach fails when candidate fit, startup signals, and email provenance are unverified.",
    outcome:
      "8-node LangGraph workflow backed by SQLite FTS5 lexical RAG, deterministic scoring, and optimistic concurrency.",
    summary:
      "A personal AI-powered startup discovery and founder-outreach workspace targeting pre-seed to Series C startups — combining PDF resume intelligence, live public source discovery, SQLite FTS5 RAG, and an 8-node LangGraph outreach workflow.",
    stack: ["Python", "LangGraph", "SQLite FTS5", "PyMuPDF", "RAG", "Agentic AI"],
    liveUrl: "https://foundry-mu-eight.vercel.app/",
    liveLabel: "Live App",
    highlights: [
      "Extracted and validated candidate skills, experience, education, and projects from PDF resumes (PyMuPDF + LLMProvider) with inline profile editing",
      "Discovered pre-seed to Series C startups across live public sources (YC OSS, SEC EDGAR Form D, Greenhouse, Lever, Ashby, RSS feeds, and job boards)",
      "Analyzed product, funding, and hiring signals with source URLs and timestamps, classifying Active vs. Hidden opportunities",
      "Identified founders and public professional emails with explicit provenance and verification status, separated from generic company contacts",
      "Implemented local SQLite FTS5 lexical RAG retrieval (evidence_documents_fts) and deterministic weighted match scoring (fit_v1, rank_v2)",
      "Built an 8-node LangGraph outreach workflow with claim-level evidence grounding, optimistic concurrency (expected_version), and manual review lifecycle tracking",
    ],
    architectureNotes: [
      {
        label: "Ingestion & Parsing",
        detail: "PyMuPDF extracts raw resume text into structured candidate JSON via LLMProvider with inline editing.",
      },
      {
        label: "Signal Classification",
        detail: "Live scrapers/feeds (YC OSS, SEC EDGAR Form D, ATS boards, RSS) stamp URLs & timestamps to separate Active vs. Hidden startups.",
      },
      {
        label: "Lexical RAG + Scoring",
        detail: "evidence_documents_fts (SQLite FTS5) retrieves grounded snippets; deterministic fit_v1 and rank_v2 score candidate-startup alignment.",
      },
      {
        label: "Concurrency & Grounding",
        detail: "8-node LangGraph enforces claim-level source attribution and expected_version optimistic locking during manual review.",
      },
    ],
    referencePattern: {
      title: "Illustrative Pattern — Optimistic Concurrency & Claim-Grounded State",
      language: "python",
      note: "Conceptual state transition illustrating Foundry's expected_version check and evidence-grounded draft gate (not a verbatim repository excerpt).",
      code: `def update_outreach_draft(conn, draft_id: str, expected_version: int, claims: list[dict]):
    # Every drafted claim must reference an indexed evidence_documents_fts row
    if not all(c.get("evidence_doc_id") for c in claims):
        raise ValueError("Ungrounded claim rejected before persistence")

    cur = conn.execute(
        """
        UPDATE outreach_drafts
        SET claims_json = ?, version = version + 1, status = 'pending_review'
        WHERE id = ? AND version = ?
        """,
        (json.dumps(claims), draft_id, expected_version),
    )
    if cur.rowcount == 0:
        raise ConcurrencyConflict("Stale expected_version; reload latest draft")`,
    },
  },
  {
    slug: "evently",
    index: "02",
    title: "Evently",
    subtitle: "Event Booking REST API",
    category: "backend",
    problem:
      "Concurrent ticket reservations can easily oversell capacity when read-then-write checks lack atomicity.",
    outcome:
      "15+ RBAC-protected REST endpoints using MongoDB transactions and atomic updates to eliminate overbooking races.",
    summary:
      "A secure RESTful event booking backend supporting organizers and attendees through role-based access control with JWT authentication.",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Swagger"],
    liveUrl: "https://evently-backend-ten.vercel.app/",
    liveLabel: "Live API",
    highlights: [
      "Designed and implemented 15+ REST API endpoints across auth, events, bookings, and analytics",
      "Role-based access control (RBAC) for organizers and attendees using JWT authentication",
      "Prevented overbooking under concurrent requests with MongoDB transactions and atomic updates",
      "Eliminated race conditions while ensuring data consistency",
      "Event discovery APIs with filtering, searching, sorting, and pagination",
      "Optimized performance with MongoDB indexes and aggregation pipelines",
      "Centralized error handling for consistent API behavior",
      "Full API documentation via Swagger/OpenAPI",
    ],
    architectureNotes: [
      {
        label: "Auth & RBAC",
        detail: "Stateless JWT middleware enforces organizer vs. attendee permissions per route.",
      },
      {
        label: "Atomic Capacity Guard",
        detail: "MongoDB multi-document sessions pair conditional capacity decrements with booking creation.",
      },
      {
        label: "Query & Analytics",
        detail: "Compound indexes and aggregation pipelines power filtered discovery and organizer analytics.",
      },
      {
        label: "Contract Docs",
        detail: "Swagger/OpenAPI specification documents all 15+ endpoints and error shapes.",
      },
    ],
    referencePattern: {
      title: "Illustrative Pattern — Atomic Seat Reservation Inside MongoDB Session",
      language: "typescript",
      note: "Conceptual transaction pattern demonstrating how atomic conditional updates prevent overbooking races (not a verbatim repository excerpt).",
      code: `const session = await mongoose.startSession();
try {
  await session.withTransaction(async () => {
    const event = await Event.findOneAndUpdate(
      { _id: eventId, availableSeats: { $gte: quantity } },
      { $inc: { availableSeats: -quantity } },
      { new: true, session }
    );
    if (!event) {
      throw new ApiError(409, "Insufficient seats remaining");
    }
    await Booking.create([{ eventId, userId, quantity }], { session });
  });
} finally {
  await session.endSession();
}`,
    },
  },
  {
    slug: "decisiontrace",
    index: "03",
    title: "DecisionTrace",
    subtitle: "AI Decision Management API",
    category: "agentic-ai",
    problem:
      "Decisions buried in meeting transcripts lack ownership, tamper detection, and schema guarantees.",
    outcome:
      "TypeScript Express API pairing SHA-256 transcript hashing, Groq SDK extraction, and Zod output validation.",
    summary:
      "A TypeScript Express API for managing team decisions from meeting transcripts — enabling teams to ingest transcripts, extract explicit decisions with Groq AI, and track decision lifecycles with a full audit trail.",
    stack: ["Node.js", "TypeScript", "Express.js", "MongoDB", "Groq SDK", "JWT", "Zod"],
    repoUrl: "https://github.com/DeepakJalumoori/DecisionTrace",
    highlights: [
      "Built a modular TypeScript REST API across auth, teams, transcripts, and decisions",
      "JWT authentication with bcrypt password hashing and team-level authorization middleware",
      "AI-powered decision extraction from meeting transcripts via Groq SDK with ownership, due dates, and confidence",
      "Computed SHA-256 source hashes for meeting transcript integrity",
      "Request and LLM output validation using Zod schemas",
      "Decision lifecycle resolution with full status change tracking and audit trail history",
      "Centralized error handling and request logging middleware",
    ],
    architectureNotes: [
      {
        label: "Transcript Integrity",
        detail: "Raw transcripts are hashed with SHA-256 at ingestion to detect post-hoc source tampering.",
      },
      {
        label: "Structured Extraction",
        detail: "Groq SDK extracts decisions, owners, due dates, and confidence scores, then Zod validates the LLM payload.",
      },
      {
        label: "Team Isolation",
        detail: "JWT + bcrypt auth pairs with team-level middleware before any transcript or decision read/write.",
      },
      {
        label: "Lifecycle Audit",
        detail: "Every status transition appends an immutable history record for traceability.",
      },
    ],
    referencePattern: {
      title: "Illustrative Pattern — Transcript Hashing & Zod-Validated LLM Extraction",
      language: "typescript",
      note: "Conceptual pipeline showing SHA-256 integrity hashing and Zod validation of Groq SDK output (not a verbatim repository excerpt).",
      code: `const sourceHash = createHash("sha256").update(rawTranscript).digest("hex");

const ExtractedDecisionSchema = z.object({
  summary: z.string().min(1),
  owner: z.string().min(1),
  dueDate: z.string().nullable(),
  confidence: z.number().min(0).max(1),
});

const rawCompletion = await groq.chat.completions.create({ /* ... */ });
const parsed = z.array(ExtractedDecisionSchema).parse(
  JSON.parse(rawCompletion.choices[0]?.message?.content ?? "[]")
);`,
    },
  },
  {
    slug: "devtinder",
    index: "04",
    title: "DevTinder",
    subtitle: "Developer Networking Platform",
    category: "full-stack",
    problem:
      "Developer networking tools need authenticated discovery paired with low-latency real-time messaging.",
    outcome:
      "Full-stack MERN platform with 10+ REST endpoints, JWT/bcrypt auth, and Socket.IO 1:1 chat.",
    summary:
      "A full-stack MERN developer networking platform enabling users to discover, connect, and communicate through a swipe-based interface.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    repoUrl: "https://github.com/DeepakJalumoori/DevTinder-Backend",
    highlights: [
      "Architected a full-stack MERN platform with 10+ RESTful API endpoints",
      "Authentication, profile management, and connection requests",
      "Secure JWT and bcrypt-based authentication protecting private routes and user data",
      "Real-time one-to-one messaging integrated with Socket.IO",
      "MongoDB schemas for users, connection requests, and chat messages",
      "Complete CRUD functionality across the platform",
      "Responsive React.js frontend with reusable components for desktop and mobile",
    ],
    architectureNotes: [
      {
        label: "REST + Auth Layer",
        detail: "10+ Express endpoints protected by JWT + bcrypt for profiles, discovery feed, and connection requests.",
      },
      {
        label: "Real-Time Socket.IO",
        detail: "Room-scoped Socket.IO events deliver 1:1 developer messages persisted to MongoDB chat schemas.",
      },
      {
        label: "Responsive Client",
        detail: "Reusable React.js components adapt the swipe/connection feed across desktop and mobile viewports.",
      },
    ],
    referencePattern: {
      title: "Illustrative Pattern — Authenticated 1:1 Socket.IO Room Messaging",
      language: "typescript",
      note: "Conceptual Socket.IO handler pairing room-scoped delivery with MongoDB persistence (not a verbatim repository excerpt).",
      code: `socket.on("sendMessage", async ({ targetUserId, text }) => {
  const roomId = [socket.data.userId, targetUserId].sort().join(":");
  const saved = await Message.create({
    senderId: socket.data.userId,
    receiverId: targetUserId,
    text,
  });
  io.to(roomId).emit("messageReceived", saved);
});`,
    },
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

