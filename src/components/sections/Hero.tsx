"use client";

import { ArrowRight, Mail, ShieldCheck, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/config/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Hero() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(16,185,129,0.08),transparent_55%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            {...fadeUp(0.05)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-charcoal/90 px-3.5 py-1.5 text-xs text-zinc-300"
          >
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono tracking-wide">
              Available for Software &amp; Security Collaboration
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl"
          >
            {SITE_CONFIG.name}
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 font-mono text-lg font-medium text-accent sm:text-2xl"
          >
            {SITE_CONFIG.role}
          </motion.p>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {SITE_CONFIG.heroSummary}
          </motion.p>

          <motion.div
            {...fadeUp(0.34)}
            className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Cybersecurity &amp; Linux Labs
            </span>
            <span className="text-zinc-700">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-accent" />
              Python, TypeScript &amp; Modern Web
            </span>
          </motion.div>

          <motion.div
            {...fadeUp(0.4)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-obsidian transition-all hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-charcoal px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
            >
              <Mail className="h-4 w-4 text-zinc-400" />
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.48)}
            className="mt-12 flex items-center gap-3 border-t border-borderSubtle/80 pt-6"
          >
            <span className="mr-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
              Connect
            </span>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                title={`${social.name} (${social.handle})`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-charcoal text-zinc-400 transition-colors hover:border-zinc-600 hover:text-zinc-100"
              >
                <SocialIcon iconKey={social.iconKey} className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
