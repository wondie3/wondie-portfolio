// Awards & recognition: genuine, verifiable items only. Empty list = group hidden.
// Dates: "2026" or "2026-11". Logos: public/images/logos/<organization-name>.png (or set `logo`).
export type AwardIcon = "trophy" | "star" | "spark" | "code";

export type Award = {
  title: string;
  org: string;
  label: string; // recognition label, e.g. "Shortlisted: offline round"
  date?: string;
  icon: AwardIcon;
  logo?: string;
  logoOrg?: string;
  note?: string;
  link?: string;
};

export const awards: Award[] = [
  {
    title: "PromptWars \u00d7 AI Vibeathon 2026",
    org: "Echo Engineers",
    label: "Shortlisted: offline round",
    date: "2026-11",
    icon: "trophy",
    note: "Shortlisted for the offline round and eligible for the Grand Finale at PW Institute of Innovation, Noida, India.",
  },
  {
    title: "GitHub Student Developer Pack",
    org: "GitHub Education",
    label: "Application approved",
    date: "2026",
    icon: "code",
  },
];
