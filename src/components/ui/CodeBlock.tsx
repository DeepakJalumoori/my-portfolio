import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  title: string;
  language: string;
  note: string;
  code: string;
}

export function CodeBlock({ title, language, note, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in restricted context
    }
  }

  return (
    <div className="overflow-hidden rounded-[12px] border border-rule bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="rounded-[6px] border border-rule bg-canvas px-2 py-0.5 font-mono text-[11px] uppercase text-accent">
            {language}
          </span>
          <span className="font-mono text-[12px] font-medium text-ink">{title}</span>
        </div>
        <button
          type="button"
          onClick={copyCode}
          aria-label="Copy reference pattern"
          className="inline-flex min-h-[44px] sm:min-h-[34px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-2.5 font-mono text-[11.5px] text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <p className="border-b border-rule bg-canvas/50 px-4 py-2 font-sans text-[12.5px] text-ink-muted">
        {note}
      </p>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.65] text-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}

