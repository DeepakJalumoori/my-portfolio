import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-rule px-5 py-8 md:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-[15px] font-bold text-ink">
            {PROFILE.name}
          </p>
          <p className="font-mono text-[12px] text-ink-muted">
            {PROFILE.role}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-[8px] px-2.5 font-mono text-[12px] text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-[8px] px-2.5 font-mono text-[12px] text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-[44px] items-center rounded-[8px] px-2.5 font-mono text-[12px] text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

