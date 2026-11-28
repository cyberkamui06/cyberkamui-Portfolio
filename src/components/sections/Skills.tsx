import { SKILL_CATEGORIES } from "@/data/skills";
import { SkillLevel } from "@/types/portfolio";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

function getLevelBadgeStyle(level: SkillLevel): string {
  switch (level) {
    case "Intermediate":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
    case "Beginner":
      return "border-sky-500/30 bg-sky-500/10 text-sky-400";
    case "Currently Learning":
      return "border-amber-500/30 bg-amber-500/10 text-amber-400";
  }
}

export function Skills() {
  return (
    <section id="skills" className="border-t border-borderSubtle py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                02 // Technical Stack
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                Skills &amp; Technologies
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-emerald-400">
                Intermediate
              </span>
              <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-sky-400">
                Beginner
              </span>
              <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-amber-400">
                Currently Learning
              </span>
            </div>
          </div>
        </MotionWrapper>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => (
            <MotionWrapper
              key={category.id}
              delay={0.08 * index}
              className="flex flex-col justify-between rounded-xl border border-borderSubtle bg-charcoal p-6 sm:p-7"
            >
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  {category.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-obsidian/70 px-3.5 py-2.5"
                    >
                      <span className="text-sm font-medium text-zinc-200">
                        {skill.name}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[11px] ${getLevelBadgeStyle(
                          skill.level
                        )}`}
                      >
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
