import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { SOCIAL_LINKS } from "@/config/site";
import { Github, ArrowUpRight } from "lucide-react";

export function Projects() {
  const githubProfile = SOCIAL_LINKS.find((s) => s.iconKey === "github");

  return (
    <section
      id="projects"
      className="border-t border-borderSubtle bg-charcoal/40 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                03 // Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                Featured Projects
              </h2>
            </div>

            {githubProfile && (
              <a
                href={githubProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 self-start rounded-lg border border-zinc-800 bg-charcoal px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white sm:self-auto"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub Profile (@cyberkamui06)</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </MotionWrapper>

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project, index) => (
            <MotionWrapper key={project.id} delay={0.1 * index}>
              <ProjectCard project={project} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
