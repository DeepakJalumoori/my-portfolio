import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { HatchDivider } from "@/components/layout/HatchDivider";
import { FoundryDiagram } from "@/components/diagrams/FoundryDiagram";
import { EventlyDiagram } from "@/components/diagrams/EventlyDiagram";
import { DecisionTraceDiagram } from "@/components/diagrams/DecisionTraceDiagram";
import { DevTinderDiagram } from "@/components/diagrams/DevTinderDiagram";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="px-5 py-16 md:px-8">
        <p className="font-mono text-[12px] text-accent">404 // project not found</p>
        <h1 className="mt-2 font-display text-[28px] font-bold text-ink">
          System record not found
        </h1>
        <p className="mt-2 text-[15px] text-ink-muted">
          No project record matches that slug.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-rule bg-surface px-4 font-mono text-[12.5px] text-ink hover:border-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <ScrollProgress />

      <section className="px-5 py-10 md:px-8">
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[12.5px] text-ink-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Projects</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[12px] text-accent tabular-nums">
              {project.index} / {project.category}
            </p>
            <h1 className="mt-1.5 font-display text-[32px] font-bold text-ink sm:text-[38px]">
              {project.title}
            </h1>
            <p className="mt-1 font-mono text-[13.5px] text-ink-muted">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-ink px-4 font-mono text-[12.5px] font-medium text-canvas transition-colors hover:bg-accent-ink"
              >
                <span>{project.liveLabel ?? "Live"}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-surface px-4 font-mono text-[12.5px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            )}
          </div>
        </div>

        <p className="mt-5 max-w-[64ch] text-[15.5px] leading-[1.65] text-ink-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </section>

      <HatchDivider />

      <section className="px-5 py-10 md:px-8">
        <h2 className="mb-4 font-mono text-[12.5px] uppercase tracking-wider text-ink-muted">
          Conceptual Architecture
        </h2>
        {project.slug === "foundry" && <FoundryDiagram variant="full" />}
        {project.slug === "evently" && <EventlyDiagram />}
        {project.slug === "decisiontrace" && <DecisionTraceDiagram />}
        {project.slug === "devtinder" && <DevTinderDiagram />}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.architectureNotes.map((note) => (
            <div
              key={note.label}
              className="rounded-[10px] border border-rule bg-surface p-4"
            >
              <h3 className="font-mono text-[12px] font-semibold text-accent">
                {note.label}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                {note.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <HatchDivider />

      <section className="px-5 py-10 md:px-8">
        <h2 className="mb-4 font-mono text-[12.5px] uppercase tracking-wider text-ink-muted">
          Implemented Engineering Capabilities
        </h2>
        <ul className="space-y-3">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-[8px] border border-rule bg-surface p-3.5 text-[14.5px] text-ink"
            >
              <span className="font-mono text-accent" aria-hidden="true">
                →
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <HatchDivider />

      <section className="px-5 py-10 md:px-8">
        <h2 className="mb-4 font-mono text-[12.5px] uppercase tracking-wider text-ink-muted">
          Reference Implementation Pattern
        </h2>
        <CodeBlock
          title={project.referencePattern.title}
          language={project.referencePattern.language}
          note={project.referencePattern.note}
          code={project.referencePattern.code}
        />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-6">
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[12.5px] text-ink-muted hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Projects</span>
          </Link>
          <div className="flex flex-wrap gap-2">
            {PROJECTS.filter((p) => p.slug !== project.slug).map((other) => (
              <Link
                key={other.slug}
                to={`/projects/${other.slug}`}
                className="inline-flex min-h-[44px] items-center rounded-[8px] border border-rule bg-surface px-3 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
              >
                {other.index} / {other.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

