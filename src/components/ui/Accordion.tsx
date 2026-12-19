import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
  id: string;
  title: string;
  meta: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex min-h-[48px] w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
            >
              <span className="font-display text-[16px] font-medium text-ink">
                {item.title}
              </span>
              <span className="flex items-center gap-3 shrink-0">
                <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                  {item.meta}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div className="pb-4 pt-1 text-[14.5px] text-ink-muted">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

