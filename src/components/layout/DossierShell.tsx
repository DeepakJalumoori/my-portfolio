import type { ReactNode } from "react";

interface DossierShellProps {
  children: ReactNode;
}

export function DossierShell({ children }: DossierShellProps) {
  return (
    <div className="mx-auto min-h-screen max-w-[840px] border-x border-rule bg-canvas pb-28">
      {children}
    </div>
  );
}

