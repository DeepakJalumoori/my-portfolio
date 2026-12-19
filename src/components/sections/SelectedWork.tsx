import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";

type ViewMode = "grid" | "list";

export function SelectedWork() {
  const [view, setView] = useState<ViewMode>("grid");

  return (
    <section id="projects" className="px-5 py-12 md:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[12px] text-ink-muted tabular-nums">
            02 / projects /0{PROJECTS.length}
          </p>
          <h2 className="mt-1 font-display text-[24px] font-bold text-ink">
            Engineering Systems
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <Tabs
            value={view}
            onValueChange={setView}
            ariaLabel="Project layout view"
            options={[
              { value: "grid", label: "Grid" },
              { value: "list", label: "List" },
            ]}
          />
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[12px] text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>All</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROJECTS.map((project) => (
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
                        aria-label={`${project.title} ${project.liveLabel ?? "Live"}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-[8px] border border-rule bg-canvas px-2.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
                        aria-label={`Repo — ${project.title} GitHub repository`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-[8px] border border-rule bg-canvas px-2.5 font-mono text-[11.5px] text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repo</span>
                      </a>
                    )}
                  </div>
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="group mt-3 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <h3 className="font-display text-[19px] font-bold text-ink group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[12px] text-ink-muted">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
                    <strong className="font-medium text-ink">Problem:</strong>{" "}
                    {project.problem}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                    <strong className="font-medium text-ink">Outcome:</strong>{" "}
                    {project.outcome}
                  </p>
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[12px] font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Architecture</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-rule border-y border-rule">
          {PROJECTS.map((project) => (
            <div
              key={project.slug}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="group flex min-h-[44px] flex-1 flex-col justify-center rounded-[8px] py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] text-accent tabular-nums">
                    {project.index}
                  </span>
                  <h3 className="font-display text-[17px] font-bold text-ink group-hover:text-accent">
                    {project.title}
                  </h3>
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
  );
}
