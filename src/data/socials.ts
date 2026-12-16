import { personal } from "./personal";

// Your online profiles. Add, remove or reorder freely.
export type SocialKey = "github" | "linkedin" | "instagram" | "x" | "telegram";

export const socials: { key: SocialKey; label: string; handle: string; href: string }[] = [
  { key: "github", label: "GitHub", handle: "wondie3", href: personal.social.github },
  { key: "linkedin", label: "LinkedIn", handle: "Wondatir Hunegnaw", href: personal.social.linkedin },
  { key: "instagram", label: "Instagram", handle: "@wondie333", href: "https://www.instagram.com/wondie333" },
  { key: "x", label: "X", handle: "@WHunegnaw1530", href: "https://x.com/WHunegnaw1530" },
  { key: "telegram", label: "Telegram", handle: "@Wondie_3", href: "https://t.me/Wondie_3" },
];
