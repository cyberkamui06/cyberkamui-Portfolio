import { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used for scripting, automation, and application logic.",
    skills: [
      { name: "Python", level: "Intermediate" },
      { name: "JavaScript", level: "Intermediate" },
      { name: "TypeScript", level: "Currently Learning" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive, accessible, and performant user interfaces.",
    skills: [
      { name: "HTML", level: "Intermediate" },
      { name: "CSS", level: "Intermediate" },
      { name: "React", level: "Beginner" },
      { name: "Next.js", level: "Currently Learning" },
      { name: "Tailwind CSS", level: "Beginner" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Networking",
    description: "Foundational security principles, OS internals, and network diagnostics.",
    skills: [
      { name: "Cybersecurity Fundamentals", level: "Intermediate" },
      { name: "Linux", level: "Intermediate" },
      { name: "Networking", level: "Beginner" },
      { name: "Security Tools & Practical Labs", level: "Beginner" },
    ],
  },
  {
    id: "devtools",
    title: "Developer Tools",
    description: "Daily environment, version control, and containerized workflows.",
    skills: [
      { name: "Git", level: "Intermediate" },
      { name: "GitHub", level: "Intermediate" },
      { name: "VS Code", level: "Intermediate" },
      { name: "Ubuntu", level: "Intermediate" },
      { name: "Docker", level: "Currently Learning" },
    ],
  },
];
