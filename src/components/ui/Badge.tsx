import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const styles =
    variant === "accent"
      ? "bg-accent-soft text-accent-ink border-accent/25"
      : "bg-surface text-ink border-rule";

  return (
    <span
      className={`inline-flex items-center rounded-[8px] border px-2.5 py-1 font-mono text-[12px] leading-4 font-medium ${styles} ${className}`}
    >
      {children}
    </span>
  );
}

