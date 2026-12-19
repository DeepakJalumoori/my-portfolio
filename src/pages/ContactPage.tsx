import { useState, type FormEvent } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { HatchDivider } from "@/components/layout/HatchDivider";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <>
      <section className="px-5 py-10 md:px-8">
        <p className="font-mono text-[12px] text-accent">04 / contact</p>
        <h1 className="mt-2 font-display text-[32px] font-bold text-ink sm:text-[38px]">
          Contact &amp; Fastest Routes
        </h1>
        <p className="mt-2 max-w-[58ch] text-[15.5px] text-ink-muted">
          Open to full-stack, backend, and Agentic AI engineering roles. Reach
          out directly via email or social profiles, or compose a message below.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-[10px] border border-rule bg-surface p-4">
            <p className="font-mono text-[11.5px] text-accent">direct email</p>
            <p className="mt-1 text-[14px] text-ink-muted">
              Copy address or open your default mail client.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <CopyEmailButton email={PROFILE.email} />
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Mailto</span>
              </a>
            </div>
          </div>

          <div className="rounded-[10px] border border-rule bg-surface p-4">
            <p className="font-mono text-[11.5px] text-accent">profiles</p>
            <p className="mt-1 text-[14px] text-ink-muted">
              Inspect repositories or connect on LinkedIn.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] border border-rule bg-canvas px-3 font-mono text-[12px] text-ink hover:border-accent hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <HatchDivider />

      <section className="px-5 py-10 md:px-8">
        <h2 className="font-display text-[22px] font-bold text-ink">
          Send an Async Message
        </h2>
        <form onSubmit={handleSubmit} className="mt-5 max-w-xl space-y-4">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block font-mono text-[12px] text-ink-muted"
            >
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="min-h-[44px] w-full rounded-[8px] border border-rule bg-surface px-3.5 font-sans text-[14.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block font-mono text-[12px] text-ink-muted"
            >
              Your email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-label="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              className="min-h-[44px] w-full rounded-[8px] border border-rule bg-surface px-3.5 font-sans text-[14.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-[12px] text-ink-muted"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              aria-label="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role details, architecture questions, or collaboration ideas..."
              className="w-full rounded-[8px] border border-rule bg-surface p-3.5 font-sans text-[14.5px] text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-ink px-5 font-mono text-[12.5px] font-medium text-canvas transition-colors hover:bg-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer"
          >
            {submitted ? "Draft Opened in Mail Client" : "Send Message"}
          </button>
        </form>
      </section>
    </>
  );
}
