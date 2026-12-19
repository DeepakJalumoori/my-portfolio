interface FoundryDiagramProps {
  variant?: "mini" | "full";
}

export function FoundryDiagram({ variant = "full" }: FoundryDiagramProps) {
  if (variant === "mini") {
    return (
      <figure className="rounded-[12px] border border-rule bg-surface p-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-rule pb-2.5">
          <span className="font-mono text-[11.5px] font-medium text-accent">
            foundry / 8-node langgraph pipeline
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            sqlite fts5 + expected_version
          </span>
        </div>
        <svg
          viewBox="0 0 640 164"
          className="h-auto w-full"
          role="img"
          aria-labelledby="foundry-mini-title foundry-mini-desc"
        >
          <title id="foundry-mini-title">Foundry Conceptual Pipeline</title>
          <desc id="foundry-mini-desc">
            Flow from PDF resume parsing and public startup signals into SQLite FTS5 RAG,
            deterministic scoring, and an 8-node LangGraph outreach generator.
          </desc>
          <defs>
            <marker
              id="arrow-mini"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent)" />
            </marker>
          </defs>

          {/* Row 1 inputs */}
          <rect x="8" y="14" width="142" height="52" rx="8" fill="var(--color-canvas)" stroke="var(--color-rule)" />
          <text x="79" y="36" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            PDF Resume
          </text>
          <text x="79" y="53" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            PyMuPDF + LLMProvider
          </text>

          <rect x="8" y="96" width="142" height="52" rx="8" fill="var(--color-canvas)" stroke="var(--color-rule)" />
          <text x="79" y="118" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            Live Signals
          </text>
          <text x="79" y="135" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            YC · EDGAR · ATS · RSS
          </text>

          {/* Connectors to FTS5 */}
          <path d="M 150 40 L 194 74" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-mini)" />
          <path d="M 150 122 L 194 88" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-mini)" />

          {/* SQLite FTS5 + Scoring */}
          <rect x="200" y="44" width="152" height="74" rx="8" fill="var(--color-canvas)" stroke="var(--color-accent)" strokeWidth="1.5" />
          <text x="276" y="70" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            SQLite FTS5 RAG
          </text>
          <text x="276" y="87" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            evidence_documents_fts
          </text>
          <text x="276" y="103" textAnchor="middle" fill="var(--color-accent)" fontFamily="var(--font-mono)" fontSize="9.5">
            fit_v1 · rank_v2
          </text>

          <path d="M 352 81 L 392 81" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-mini)" />

          {/* 8-Node LangGraph */}
          <rect x="398" y="44" width="132" height="74" rx="8" fill="var(--color-canvas)" stroke="var(--color-rule)" />
          <text x="464" y="70" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
            LangGraph (8)
          </text>
          <text x="464" y="87" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            Claim Grounding
          </text>
          <text x="464" y="103" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            expected_version
          </text>

          <path d="M 530 81 L 558 81" stroke="var(--color-accent)" strokeWidth="1.5" fill="none" markerEnd="url(#arrow-mini)" />

          {/* Output */}
          <rect x="564" y="52" width="68" height="58" rx="8" fill="var(--color-accent-soft)" stroke="var(--color-accent)" />
          <text x="598" y="77" textAnchor="middle" fill="var(--color-accent-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">
            Review
          </text>
          <text x="598" y="93" textAnchor="middle" fill="var(--color-accent-ink)" fontFamily="var(--font-mono)" fontSize="9">
            Verified
          </text>
        </svg>
      </figure>
    );
  }

  return (
    <figure className="rounded-[12px] border border-rule bg-surface p-5">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <span className="font-mono text-[12px] font-medium text-accent">
          conceptual architecture — foundry 8-node workflow
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          illustrative pipeline (not verbatim source)
        </span>
      </figcaption>
      <svg
        viewBox="0 0 760 220"
        className="h-auto w-full"
        role="img"
        aria-labelledby="foundry-full-title foundry-full-desc"
      >
        <title id="foundry-full-title">Foundry 8-Node LangGraph Architecture</title>
        <desc id="foundry-full-desc">
          Eight-stage conceptual flow: PDF Parse, Signal Discovery, Active/Hidden Classification,
          Founder Provenance, SQLite FTS5 Retrieval, Deterministic Scoring, Claim-Grounded Draft,
          and Optimistic Review Lock.
        </desc>
        <defs>
          <marker
            id="arrow-full"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent)" />
          </marker>
        </defs>

        {[
          { x: 14, y: 20, n: "01", t: "PDF Parse", s: "PyMuPDF + LLM" },
          { x: 200, y: 20, n: "02", t: "Discover", s: "YC · EDGAR · ATS" },
          { x: 386, y: 20, n: "03", t: "Classify", s: "Active vs Hidden" },
          { x: 572, y: 20, n: "04", t: "Provenance", s: "Founder Emails" },
          { x: 572, y: 132, n: "05", t: "FTS5 RAG", s: "evidence_docs" },
          { x: 386, y: 132, n: "06", t: "Score", s: "fit_v1 / rank_v2" },
          { x: 200, y: 132, n: "07", t: "Ground Draft", s: "Claim Citations" },
          { x: 14, y: 132, n: "08", t: "Review Gate", s: "expected_version" },
        ].map((node) => (
          <g key={node.n}>
            <rect
              x={node.x}
              y={node.y}
              width="172"
              height="66"
              rx="8"
              fill="var(--color-canvas)"
              stroke={node.n === "05" || node.n === "08" ? "var(--color-accent)" : "var(--color-rule)"}
              strokeWidth={node.n === "05" || node.n === "08" ? "1.5" : "1"}
            />
            <text
              x={node.x + 12}
              y={node.y + 22}
              fill="var(--color-accent)"
              fontFamily="var(--font-mono)"
              fontSize="10"
              fontWeight="600"
            >
              {node.n}
            </text>
            <text
              x={node.x + 34}
              y={node.y + 22}
              fill="var(--color-ink)"
              fontFamily="var(--font-mono)"
              fontSize="11.5"
              fontWeight="600"
            >
              {node.t}
            </text>
            <text
              x={node.x + 12}
              y={node.y + 44}
              fill="var(--color-ink-muted)"
              fontFamily="var(--font-mono)"
              fontSize="10"
            >
              {node.s}
            </text>
          </g>
        ))}

        {/* Top row arrows */}
        <path d="M 186 53 L 196 53" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
        <path d="M 372 53 L 382 53" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
        <path d="M 558 53 L 568 53" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
        {/* Down connector */}
        <path d="M 658 86 L 658 126" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
        {/* Bottom row arrows (right to left) */}
        <path d="M 572 165 L 562 165" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
        <path d="M 386 165 L 376 165" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
        <path d="M 200 165 L 190 165" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-full)" />
      </svg>
    </figure>
  );
}

