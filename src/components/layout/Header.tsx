import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Sheet } from "@/components/ui/Sheet";

interface HeaderProps {
  onOpenCommand: () => void;
}

export function Header({ onOpenCommand }: HeaderProps) {
  const { pathname } = useLocation();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== "undefined"
      ? document.documentElement.classList.contains("dark")
      : false
  );

  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[840px] items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center font-display text-[18px] font-bold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {PROFILE.brand.replace(".", "")}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/"
                : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex min-h-[44px] items-center rounded-[8px] px-3 font-mono text-[12.5px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "bg-surface text-ink"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Jump — open command palette"
            className="hidden min-h-[44px] items-center gap-2 rounded-[8px] border border-rule bg-surface px-3 font-mono text-[12px] text-ink-muted transition-colors hover:border-accent hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Jump</span>
            <kbd className="rounded-[4px] border border-rule bg-canvas px-1.5 py-0.5 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-rule bg-surface text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={sheetOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-rule bg-surface text-ink hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Navigation">
        {navItems.map((item) => {
          const active =
            item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex min-h-[44px] items-center rounded-[8px] px-3 font-mono text-[13.5px] font-medium ${
                active
                  ? "bg-accent-soft text-accent-ink"
                  : "text-ink hover:bg-surface"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => {
            setSheetOpen(false);
            onOpenCommand();
          }}
          className="mt-2 flex min-h-[44px] items-center gap-2 rounded-[8px] border border-rule bg-surface px-3 font-mono text-[13px] text-ink cursor-pointer"
        >
          <Search className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <span>Command Palette</span>
        </button>
      </Sheet>
    </header>
  );
}
