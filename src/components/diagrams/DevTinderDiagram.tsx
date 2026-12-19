export function DevTinderDiagram() {
  return (
    <figure className="rounded-[12px] border border-rule bg-surface p-5">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-rule pb-3">
        <span className="font-mono text-[12px] font-medium text-accent">
          conceptual architecture — devtinder mern + socket.io
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          illustrative pipeline (not verbatim source)
        </span>
      </figcaption>
      <svg
        viewBox="0 0 760 150"
        className="h-auto w-full"
        role="img"
        aria-labelledby="devtinder-title devtinder-desc"
      >
        <title id="devtinder-title">DevTinder Real-Time Architecture</title>
        <desc id="devtinder-desc">
          React client authenticates with JWT and bcrypt over 10+ Express REST endpoints and
          communicates 1:1 via Socket.IO rooms backed by MongoDB schemas.
        </desc>
        <defs>
          <marker
            id="arrow-devtinder"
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
          { x: 14, t: "React Client", s: "Feed & 1:1 Chat" },
          { x: 202, t: "Express + JWT", s: "10+ REST Endpoints" },
          { x: 390, t: "Socket.IO", s: "Room Events" },
          { x: 578, t: "MongoDB", s: "Users · Requests · Chat" },
        ].map((box, i) => (
          <g key={box.t}>
            <rect
              x={box.x}
              y="34"
              width="166"
              height="74"
              rx="8"
              fill={i === 3 ? "var(--color-accent-soft)" : "var(--color-canvas)"}
              stroke={i === 2 ? "var(--color-accent)" : "var(--color-rule)"}
              strokeWidth={i === 2 ? "1.5" : "1"}
            />
            <text
              x={box.x + 83}
              y="66"
              textAnchor="middle"
              fill={i === 3 ? "var(--color-accent-ink)" : "var(--color-ink)"}
              fontFamily="var(--font-mono)"
              fontSize="11.5"
              fontWeight="600"
            >
              {box.t}
            </text>
            <text
              x={box.x + 83}
              y="86"
              textAnchor="middle"
              fill={i === 3 ? "var(--color-accent-ink)" : "var(--color-ink-muted)"}
              fontFamily="var(--font-mono)"
              fontSize="10"
            >
              {box.s}
            </text>
          </g>
        ))}

        <path d="M 180 71 L 196 71" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-devtinder)" />
        <path d="M 368 71 L 384 71" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-devtinder)" />
        <path d="M 556 71 L 572 71" stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#arrow-devtinder)" />
      </svg>
    </figure>
  );
}

