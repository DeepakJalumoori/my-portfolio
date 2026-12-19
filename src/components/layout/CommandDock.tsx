import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Command } from "cmdk";
import { ArrowUpRight, Copy, FolderGit2, Home, Mail, Search, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface CommandDockProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenQuickMessage: () => void;
}

export function CommandDock({
  open,
  onOpenChange,
  onOpenQuickMessage,
}: CommandDockProps) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "/" && !isInput && !open) {
        e.preventDefault();
        onOpenChange(true);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  function go(path: string) {
    onOpenChange(false);
    navigate(path);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <>
      {/* Persistent bottom-centered dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-[12px] border border-rule bg-canvas/90 p-1.5 backdrop-blur-md">
          <button
            type="button"
            onClick={() => onOpenChange(true)}
            aria-label="Search portfolio — open command dock"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] px-3 font-mono text-[12px] text-ink-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Search portfolio...</span>
            <kbd className="hidden rounded-[4px] border border-rule bg-surface px-1.5 py-0.5 text-[10px] sm:inline-flex">
              /
            </kbd>
          </button>

          <span className="h-5 w-px bg-rule" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenQuickMessage}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] bg-accent px-3.5 font-mono text-[12px] font-medium text-canvas transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Say hi</span>
          </button>
        </div>
      </div>

      {/* Command Palette Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-28"
        >
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-xs"
            onClick={() => onOpenChange(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-[12px] border border-rule bg-canvas text-ink">
            <Command label="Command Menu">
              <div className="flex items-center border-b border-rule px-3.5">
                <Terminal className="mr-2.5 h-4 w-4 text-accent" aria-hidden="true" />
                <Command.Input
                  id="command-palette-input"
                  name="command-search"
                  aria-label="Search routes, projects, and actions"
                  autoFocus
                  placeholder="Type a route, project, or action..."
                  className="h-12 w-full bg-transparent font-mono text-[13px] text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="min-h-[44px] px-2 font-mono text-[11px] text-ink-muted hover:text-ink cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center font-mono text-[12.5px] text-ink-muted">
                  No matching commands found.
                </Command.Empty>

                <Command.Group
                  heading="Navigate"
                  className="px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  <Command.Item
                    onSelect={() => go("/")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                  >
                    <Home className="h-4 w-4" aria-hidden="true" />
                    <span>Home</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => go("/projects")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>All Projects</span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => go("/contact")}
                    className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Contact &amp; Fastest Routes</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group
                  heading="Architecture Deep Dives"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  {PROJECTS.map((p) => (
                    <Command.Item
                      key={p.slug}
                      onSelect={() => go(`/projects/${p.slug}`)}
                      className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                    >
                      <span>
                        {p.index} / {p.title}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {p.stack[0]}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group
                  heading="Actions"
                  className="mt-1 px-2 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  <Command.Item
                    onSelect={copyEmail}
                    className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                  >
                    <span className="flex items-center gap-2.5">
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copied ? "Copied email!" : `Copy ${PROFILE.email}`}</span>
                    </span>
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      onOpenChange(false);
                      window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                  >
                    <span>Open GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  </Command.Item>
                  <Command.Item
                    onSelect={() => {
                      onOpenChange(false);
                      window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer");
                    }}
                    className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2.5 font-sans text-[14px] text-ink aria-selected:bg-surface aria-selected:text-accent"
                  >
                    <span>Open LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </>
  );
}
