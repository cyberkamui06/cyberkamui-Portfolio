import { Github, Linkedin, Instagram, Twitter, Mail } from "lucide-react";
import { SocialLink } from "@/types/portfolio";

export function SocialIcon({
  iconKey,
  className = "h-4 w-4",
}: {
  iconKey: SocialLink["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "github":
      return <Github className={className} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className={className} aria-hidden="true" />;
    case "instagram":
      return <Instagram className={className} aria-hidden="true" />;
    case "twitter":
      return <Twitter className={className} aria-hidden="true" />;
    case "mail":
      return <Mail className={className} aria-hidden="true" />;
  }
}
