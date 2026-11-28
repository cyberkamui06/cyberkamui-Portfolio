import { Terminal, Shield, Cpu, GitBranch } from "lucide-react";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

const PILLARS = [
  {
    icon: Shield,
    title: "Cybersecurity & Linux",
    description:
      "Exploring defensive security principles, Ubuntu/Linux administration, networking fundamentals, and hands-on lab environments.",
  },
  {
    icon: Terminal,
    title: "Python & Scripting",
    description:
      "Writing clean, structured Python utilities to automate workflows, process data, and solve practical technical problems.",
  },
  {
    icon: Cpu,
    title: "Modern Web Engineering",
    description:
      "Building responsive, component-driven web applications with HTML, CSS, JavaScript, TypeScript, React, and Next.js.",
  },
  {
    icon: GitBranch,
    title: "Open Source & Version Control",
    description:
      "Maintaining disciplined Git workflows on GitHub while continuously learning and shipping practical software projects.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="border-t border-borderSubtle bg-charcoal/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            01 // About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Engineering with curiosity, clarity, and security in mind.
          </h2>
        </MotionWrapper>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <MotionWrapper
            delay={0.1}
            className="space-y-5 text-base leading-relaxed text-zinc-400 lg:col-span-6"
          >
            <p>
              I am <strong className="font-medium text-zinc-200">CyberKamui</strong>, a
              cybersecurity enthusiast and software developer focused on building
              practical digital solutions and understanding how systems operate beneath
              the surface.
            </p>
            <p>
              My technical work sits at the intersection of{" "}
              <span className="text-zinc-200">software development</span> and{" "}
              <span className="text-zinc-200">cybersecurity</span>. Whether I am
              developing responsive web applications, writing Python scripts, or
              configuring Linux environments and network labs, I prioritize clean
              architecture, reliability, and continuous improvement.
            </p>
            <p>
              I believe the best way to master technology is by building real projects,
              inspecting how open-source tools work, documenting progress through Git and
              GitHub, and steadily leveling up every layer of the stack.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <MotionWrapper
                  key={pillar.title}
                  delay={0.12 + index * 0.06}
                  className="rounded-xl border border-borderSubtle bg-charcoal p-5 transition-colors hover:border-zinc-700"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-obsidian text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-zinc-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </MotionWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
