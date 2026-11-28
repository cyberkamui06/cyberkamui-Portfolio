import { JOURNEY_ENTRIES } from "@/data/journey";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

export function Journey() {
  return (
    <section id="journey" className="border-t border-borderSubtle py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            04 // Development Trajectory
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Learning &amp; Engineering Journey
          </h2>
          <p className="mt-3 max-w-2xl text-base text-zinc-400">
            A structured look at my hands-on technical progression across software
            engineering, Linux environments, and cybersecurity fundamentals.
          </p>
        </MotionWrapper>

        <div className="relative mt-12 border-l border-zinc-800 pl-6 sm:ml-4 sm:pl-10 space-y-10">
          {JOURNEY_ENTRIES.map((entry, index) => (
            <MotionWrapper
              key={entry.id}
              delay={0.08 * index}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent bg-obsidian sm:-left-[47px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <div className="rounded-xl border border-borderSubtle bg-charcoal p-6 transition-colors hover:border-zinc-700">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {entry.period}
                  </span>
                  <span className="rounded-md border border-zinc-800 bg-obsidian px-2.5 py-0.5 font-mono text-xs text-zinc-400">
                    {entry.focusArea}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-semibold text-zinc-100 sm:text-xl">
                  {entry.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {entry.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
