import { SKILL_MATRIX } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";

export function SkillMatrix() {
  return (
    <section id="skills" className="px-5 py-12 md:px-8">
      <div className="mb-6">
        <p className="font-mono text-[12px] text-ink-muted tabular-nums">
          01 / skills &amp; stack /0{SKILL_MATRIX.length}
        </p>
        <h2 className="mt-1 font-display text-[24px] font-bold text-ink">
          Stack &amp; Engineering Matrix
        </h2>
      </div>

      <div className="divide-y divide-rule border-y border-rule">
        {SKILL_MATRIX.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-[150px_1fr] sm:items-start sm:gap-4"
          >
            <h3 className="pt-1 font-mono text-[12.5px] font-medium lowercase text-accent">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

