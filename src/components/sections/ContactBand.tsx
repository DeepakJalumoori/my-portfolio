import { Link } from "react-router";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

interface ContactBandProps {
  onOpenQuickMessage: () => void;
}

export function ContactBand({ onOpenQuickMessage }: ContactBandProps) {
  return (
    <section id="contact" className="px-5 py-12 md:px-8">
      <div className="rounded-[10px] border border-rule bg-surface p-6 md:p-8">
        <p className="font-mono text-[12px] text-accent tabular-nums">
          04 / contact
        </p>
        <h2 className="mt-2 font-display text-[26px] font-bold text-ink sm:text-[30px]">
          Let&apos;s build dependable systems.
        </h2>
        <p className="mt-2 max-w-[54ch] text-[15px] text-ink-muted">
          Open to full-stack, backend, and Agentic AI engineering roles. Pick the
          fastest route below or send an async message.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <CopyEmailButton email={PROFILE.email} />

          <button
            type="button"
            onClick={onOpenQuickMessage}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-ink px-4 py-2 font-mono text-[12.5px] font-medium text-canvas transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Quick Message</span>
          </button>

          <Link
            to="/contact"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-4 py-2 font-mono text-[12.5px] text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>All Routes</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3.5 py-2 font-mono text-[12.5px] text-ink-muted transition-colors hover:border-accent hover:text-ink"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3.5 py-2 font-mono text-[12.5px] text-ink-muted transition-colors hover:border-accent hover:text-ink"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}

