import { Terminal } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "@/config/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-borderSubtle bg-obsidian py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-zinc-100"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-charcoal text-accent">
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-sm font-semibold">
                {SITE_CONFIG.name}
              </span>
            </a>
            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-zinc-500">
              Engineered with Next.js, TypeScript, and Tailwind CSS. Focused on
              practical software development, Linux systems, and cybersecurity.
            </p>
          </div>

          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-400">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-zinc-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-borderSubtle/80 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
            <span>
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </span>
            <span className="hidden sm:inline">•</span>
            <a
              href={SITE_CONFIG.emailHref}
              className="font-mono text-zinc-400 transition-colors hover:text-accent"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800 bg-charcoal text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
              >
                <SocialIcon iconKey={social.iconKey} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
