import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SPRING_CRISP } from "@/lib/motion";
import { FoundryDiagram } from "@/components/diagrams/FoundryDiagram";
import { EventlyDiagram } from "@/components/diagrams/EventlyDiagram";
import { DecisionTraceDiagram } from "@/components/diagrams/DecisionTraceDiagram";
import { DevTinderDiagram } from "@/components/diagrams/DevTinderDiagram";

export function ArchitectureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = PROJECTS.length;

  function prev() {
    setActiveIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % total);
  }

  const activeProject = PROJECTS[activeIndex];

  return (
    <div className="mt-8" aria-roledescription="carousel" aria-label="Project architectures">
      {/* Top Bar: Counter + Prev/Next Controls (>= 44x44px) */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[12px] font-medium text-accent tabular-nums">
            {activeProject.index} / 0{total}
          </span>
          <span className="font-mono text-[12px] text-ink-muted">
            {activeProject.title} — {activeProject.subtitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous architecture diagram"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-rule bg-surface text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next architecture diagram"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-rule bg-surface text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Sliding Track */}
      <div className="overflow-hidden rounded-[12px] border border-rule bg-surface/40">
        <motion.div
          className="flex touch-pan-y"
          animate={{ x: `-${activeIndex * 100}%` }}
          transition={SPRING_CRISP}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (info.offset.x < -50 || info.velocity.x < -300) {
              next();
            } else if (info.offset.x > 50 || info.velocity.x > 300) {
              prev();
            }
          }}
        >
          {PROJECTS.map((project) => (
            <div key={project.slug} className="w-full shrink-0 p-3 sm:p-4">
              {project.slug === "foundry" && <FoundryDiagram variant="mini" />}
              {project.slug === "evently" && <EventlyDiagram />}
              {project.slug === "decisiontrace" && <DecisionTraceDiagram />}
              {project.slug === "devtinder" && <DevTinderDiagram />}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="max-w-[54ch] text-[13.5px] text-ink-muted">
                  {project.outcome}
                </p>
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] font-medium text-accent transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>Inspect {project.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Clickable Slide Selector Tabs */}
      <div
        className="mt-3 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Select project architecture"
      >
        {PROJECTS.map((project, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[44px] rounded-[8px] border px-3 font-mono text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer ${
                active
                  ? "border-accent bg-accent-soft text-accent-ink"
                  : "border-rule bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {project.index} · {project.title}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing architecture {activeIndex + 1} of {total}: {activeProject.title}
      </p>
    </div>
  );
}
