import { Link } from "react-router";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ArchitectureCarousel } from "@/components/sections/ArchitectureCarousel";

interface HeroSectionProps {
  onOpenQuickMessage: () => void;
}

export function HeroSection({ onOpenQuickMessage }: HeroSectionProps) {
  return (
    <section className="px-5 py-10 md:px-8 md:py-14">
      <div>
        <p className="font-mono text-[12px] font-medium text-accent">
          system portfolio // full-stack &amp; agentic ai
        </p>
        <h1 className="mt-2 font-display text-[32px] leading-[1.08] font-bold tracking-tight text-ink sm:text-[40px]">
          {PROFILE.name}
        </h1>
        <p className="mt-2 font-mono text-[14px] font-medium text-ink-muted">
          {PROFILE.role}
        </p>
      </div>

      {/* Single-line crisp bio */}
      <p className="mt-5 max-w-[65ch] text-[15.5px] leading-[1.6] text-ink">
        {PROFILE.summary}
      </p>

      {/* Action Row (all >= 44px touch target height) */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-ink px-4 py-2 font-mono text-[12.5px] font-medium text-canvas transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>View Projects</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={onOpenQuickMessage}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-rule bg-canvas px-4 py-2 font-mono text-[12.5px] font-medium text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
        >
          Quick Message
        </button>

        <CopyEmailButton email={PROFILE.email} />

        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] text-ink-muted transition-colors hover:border-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">GitHub</span>
        </a>

        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] text-ink-muted transition-colors hover:border-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
      </div>

      {/* Netflix-style horizontal Architecture Carousel */}
      <ArchitectureCarousel />
    </section>
  );
}
