export type SkillLevel = "Intermediate" | "Beginner" | "Currently Learning";

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl: string;
  featured: boolean;
  status: "Completed" | "Active";
  previewTheme: {
    brandLabel: string;
    subtitle: string;
    accentHex: string;
  };
}

export interface JourneyEntry {
  id: string;
  period: string;
  title: string;
  focusArea: string;
  description: string;
  tags: string[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  ariaLabel: string;
  iconKey: "github" | "linkedin" | "instagram" | "twitter" | "mail";
}
