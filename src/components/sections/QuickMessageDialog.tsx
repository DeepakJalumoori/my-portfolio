import { useState, type FormEvent } from "react";
import { PROFILE } from "@/data/profile";
import { Dialog } from "@/components/ui/Dialog";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

interface QuickMessageDialogProps {
  open: boolean;
  onClose: () => void;
}

export function QuickMessageDialog({ open, onClose }: QuickMessageDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <Dialog
      open={open}
      onClose={() => {
        setSent(false);
        onClose();
      }}
      title="Send a quick message"
      description="Opens your mail client pre-filled, or copy the address directly."
    >
      <div className="mb-4">
        <CopyEmailButton email={PROFILE.email} className="w-full justify-center" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label
            htmlFor="quick-name"
            className="mb-1 block font-mono text-[11.5px] text-ink-muted"
          >
            Your name
          </label>
          <input
            id="quick-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-label="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="min-h-[44px] w-full rounded-[8px] border border-rule bg-surface px-3 font-sans text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quick-email"
            className="mb-1 block font-mono text-[11.5px] text-ink-muted"
          >
            Your email
          </label>
          <input
            id="quick-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-label="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="min-h-[44px] w-full rounded-[8px] border border-rule bg-surface px-3 font-sans text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="quick-message"
            className="mb-1 block font-mono text-[11.5px] text-ink-muted"
          >
            Message
          </label>
          <textarea
            id="quick-message"
            name="message"
            required
            rows={3}
            aria-label="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Role, project, or engineering problem..."
            className="w-full rounded-[8px] border border-rule bg-surface p-3 font-sans text-[14px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] bg-accent px-4 font-mono text-[12.5px] font-medium text-canvas transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
        >
          {sent ? "Draft opened in mail client" : "Open Draft in Mail Client"}
        </button>
      </form>
    </Dialog>
  );
}
