import { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    id: "noir-and-bean",
    title: "NOIR & BEAN",
    tagline: "Artisanal Coffee Brand & E-Commerce Web Experience",
    description:
      "A modern coffee brand and e-commerce website featuring a refined dark-editorial aesthetic, curated product presentation, and a responsive customer ordering flow.",
    highlights: [
      "Clean, responsive storefront layout designed for seamless browsing across desktop and mobile devices.",
      "Interactive product showcase and streamlined cart/ordering interactions built with vanilla web standards.",
      "Deployed and live on Render with modular asset organization.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://noir-and-bean-site.onrender.com/",
    repoUrl: "https://github.com/cyberkamui06/noir-and-bean",
    featured: true,
    status: "Completed",
    previewTheme: {
      brandLabel: "NOIR & BEAN",
      subtitle: "Small-Batch Specialty Roasters • Est. Craft & Commerce",
      accentHex: "#D97706",
    },
  },
];
