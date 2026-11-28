"use client";

import { ExternalLink, Github, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-xl border border-borderSubtle bg-charcoal transition-colors hover:border-zinc-700"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative flex flex-col justify-between border-b border-borderSubtle bg-[#0C0C0E] p-6 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live website`}
                className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="truncate max-w-[180px] sm:max-w-[230px]">
                  {project.liveUrl.replace(/^https?:\/\//, "")}
                </span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            )}
          </div>

          <div className="my-8 flex flex-col items-center justify-center rounded-lg border border-zinc-800/90 bg-gradient-to-b from-zinc-900/90 to-obsidian px-6 py-12 text-center shadow-inner">
            <span className="mb-3 inline-block rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-amber-400">
              Featured Production Build
            </span>
            <h4 className="font-serif text-3xl font-semibold tracking-[0.18em] text-zinc-100 sm:text-4xl">
              {project.previewTheme.brandLabel}
            </h4>
            <p className="mt-3 max-w-sm text-xs tracking-wide text-zinc-400 sm:text-sm">
              {project.previewTheme.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-4 py-2 text-xs font-medium text-obsidian transition-colors hover:bg-white"
                >
                  Launch Storefront
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="font-mono">STATUS: {project.status.toUpperCase()}</span>
            <span className="font-mono">HOSTING: RENDER</span>
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent">
                {project.tagline}
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {project.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-borderSubtle pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-obsidian transition-all hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
            >
              <Github className="h-4 w-4" />
              <span>View Source Code</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
