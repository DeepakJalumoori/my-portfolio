import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, type ProjectEntry } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Tabs } from "@/components/ui/Tabs";
import { HatchDivider } from "@/components/layout/HatchDivider";

type CategoryFilter = "all" | ProjectEntry["category"];
type ViewMode = "grid" | "list";

export function ProjectsPage() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [view, setView] = useState<ViewMode>("grid");

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <section className="px-5 py-10 md:px-8 md:py-12">
        <p className="font-mono text-[12px] text-accent tabular-nums">
          01 / projects index /0{filtered.length}
        </p>
        <h1 className="mt-2 font-display text-[32px] font-bold text-ink sm:text-[38px]">
          Engineering Systems
        </h1>
        <p className="mt-2 max-w-[60ch] text-[15.5px] text-ink-muted">
          Four end-to-end backend, full-stack, and Agentic AI systems. Select any
          project to inspect its conceptual architecture diagram and engineering
          notes.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { value: "all", label: "All (4)" },
                { value: "agentic-ai", label: "Agentic AI" },
                { value: "backend", label: "Backend" },
                { value: "full-stack", label: "Full-Stack" },
              ] as const
            ).map((btn) => {
              const active = filter === btn.value;
              return (
                <button
                  key={btn.value}
                  type="button"
                  onClick={() => setFilter(btn.value)}
                  className={`min-h-[44px] rounded-[8px] border px-3.5 font-mono text-[12px] font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-accent bg-accent-soft text-accent-ink"
                      : "border-rule bg-surface text-ink-muted hover:text-ink"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <Tabs
            value={view}
            onValueChange={setView}
            ariaLabel="Projects view mode"
            options={[
              { value: "grid", label: "Grid" },
              { value: "list", label: "List" },
            ]}
          />
        </div>
      </section>

      <HatchDivider />

      <section className="px-5 py-10 md:px-8">
        {view === "grid" ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-[10px] border border-rule bg-surface p-5 transition-colors hover:border-accent"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] text-accent tabular-nums">
                      {project.index} / {project.category}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-rule bg-canvas px-2.5 font-mono text-[11.5px] text-ink hover:border-accent hover:text-accent"
                        >
                          <span>{project.liveLabel ?? "Live"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-rule bg-canvas px-2.5 font-mono text-[11.5px] text-ink hover:border-accent hover:text-accent"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Repo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="group mt-3 block"
                  >
                    <h2 className="font-display text-[20px] font-bold text-ink group-hover:text-accent">
                      {project.title}
                    </h2>
                    <p className="mt-0.5 font-mono text-[12px] text-ink-muted">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                  </Link>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[12px] font-medium text-accent hover:underline"
                  >
                    <span>Deep Dive</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-rule border-y border-rule">
            {filtered.map((project) => (
              <div
                key={project.slug}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="group flex min-h-[44px] flex-1 flex-col justify-center py-1"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[12px] text-accent tabular-nums">
                      {project.index}
                    </span>
                    <h2 className="font-display text-[17px] font-bold text-ink group-hover:text-accent">
                      {project.title}
                    </h2>
                    <span className="font-mono text-[11.5px] text-ink-muted">
                      — {project.subtitle}
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] text-ink-muted">
                    {project.outcome}
                  </p>
                </Link>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-rule bg-surface px-3 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
                    >
                      <span>{project.liveLabel ?? "Live"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-rule bg-surface px-3 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repo</span>
                    </a>
                  )}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] text-accent hover:border-accent"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

