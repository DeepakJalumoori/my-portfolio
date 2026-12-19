import { PROFILE } from "@/data/profile";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";

export function CredentialsSection() {
  return (
    <section id="credentials" className="px-5 py-12 md:px-8">
      <div className="mb-6">
        <p className="font-mono text-[12px] text-ink-muted tabular-nums">
          03 / education &amp; algorithms /02
        </p>
        <h2 className="mt-1 font-display text-[24px] font-bold text-ink">
          Education &amp; Foundations
        </h2>
      </div>

      <Accordion
        defaultOpenId="education"
        items={[
          {
            id: "education",
            title: PROFILE.education.degree,
            meta: `${PROFILE.education.years} · ${PROFILE.education.cgpa}`,
            content: (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p>
                  Focused undergraduate honors curriculum in Data Science, Machine
                  Learning, and Distributed Systems foundations.
                </p>
                <Badge variant="accent">{PROFILE.education.cgpa}</Badge>
              </div>
            ),
          },
          {
            id: "dsa",
            title: `${PROFILE.dsa.count} ${PROFILE.dsa.headline}`,
            meta: "C++ · 7 Domains",
            content: (
              <div>
                <p>{PROFILE.dsa.subline}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {PROFILE.dsa.topics.map((topic) => (
                    <Badge key={topic}>{topic}</Badge>
                  ))}
                </div>
              </div>
            ),
          },
        ]}
      />
    </section>
  );
}

