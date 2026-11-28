import { SocialLink } from "@/types/portfolio";

function normalizeSiteUrl(rawUrl?: string): string {
  const fallback = "https://cyberkamui-portfolio-97cv.vercel.app";
  if (!rawUrl || !rawUrl.trim()) return fallback;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export const SITE_CONFIG = {
  name: "CyberKamui",
  title: "CyberKamui — Cybersecurity Enthusiast & Software Developer",
  description:
    "Personal portfolio of CyberKamui. Building practical digital solutions, exploring cybersecurity, developing software, and working with Linux and modern web technologies.",
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  email: "lorddalynx@gmail.com",
  emailHref: "mailto:lorddalynx@gmail.com",
  role: "Cybersecurity Enthusiast & Software Developer",
  heroSummary:
    "I build practical digital solutions, explore cybersecurity, develop software, and experiment with emerging technologies.",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    handle: "@cyberkamui06",
    url: "https://github.com/cyberkamui06",
    ariaLabel: "Visit CyberKamui on GitHub",
    iconKey: "github",
  },
  {
    name: "LinkedIn",
    handle: "Kolade Akinyemi Olayiwola",
    url: "https://linkedin.com/in/kolade-akinyemi-olayiwola-18a25028b",
    ariaLabel: "Connect with CyberKamui on LinkedIn",
    iconKey: "linkedin",
  },
  {
    name: "X (Twitter)",
    handle: "@cyberkamui06",
    url: "https://x.com/cyberkamui06",
    ariaLabel: "Follow CyberKamui on X (Twitter)",
    iconKey: "twitter",
  },
  {
    name: "Instagram",
    handle: "@cyber.kamui06",
    url: "https://www.instagram.com/cyber.kamui06?igsi=ejJnOGc4NnYwYXow",
    ariaLabel: "Follow CyberKamui on Instagram",
    iconKey: "instagram",
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Journey", href: "#journey", id: "journey" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;
