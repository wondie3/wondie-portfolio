// Experience, education and activities. Add an entry by copying one block.
// Dates: "2025", "2025-03" or "2026-11-27". end: "present" marks a current role.
// status: "current" | "upcoming" | "completed" (current is automatic when end is "present").
// Logos: put the file in public/images/logos/ named after the organization, or set `logo`.
// Leave a field out and it is simply not shown. Nothing here is invented.
export type EntryStatus = "current" | "upcoming" | "completed";

export type Entry = {
  title: string;
  org: string;
  start?: string;
  end?: string;
  status?: EntryStatus;
  featured?: boolean;
  logo?: string;
  note?: string;
  project?: { label: string; text: string };
  focus?: string[];
  responsibilities?: string[];
  link?: string;
};

export type Activity = {
  title: string;
  tag: string;
  icon: "code" | "spark" | "leaf" | "growth";
  note?: string;
};

export const education: Entry[] = [
  {
    title: "Computer Science",
    org: "Addis Ababa University",
    start: "2024",
    end: "present",
    note: "Third-year student",
  },
];

// Experience & Leadership (timeline)
export const experience: Entry[] = [
  {
    title: "Campus Ambassador",
    org: "Eco Friend Global Movement",
    start: "2026-10",
    end: "present",
    status: "current",
    featured: true,
    focus: ["Leadership", "Environmental awareness", "Campus engagement"],
    responsibilities: [
      "Support the organization\u2019s environmental awareness and engagement initiatives.",
      "Help promote environmental activities and encourage student participation.",
      "Share relevant campaigns and opportunities within the campus community.",
      "Support communication between the organization and the student community.",
    ],
  },
  {
    title: "Hackathon Participant",
    org: "AI Vibeathon 2026",
    start: "2026-11-25",
    end: "2026-11-28",
    status: "completed",
    note: "PromptWars \u00d7 Echo Engineers. Shortlisted for the offline round (Grand Finale).",
    focus: ["AI", "Hackathon"],
  },
  {
    title: "Hackathon Participant",
    org: "Dev3pack Global Hackathon 2026",
    start: "2026-11-27",
    end: "2026-11-29",
    status: "completed",
    project: { label: "Project", text: "MeterBox: Payment Rails for AI Agents." },
    focus: ["AI agents", "Payments"],
  },
];

// Activities & Involvement (cards). Empty = group hidden.
export const activities: Activity[] = [
  { title: "Web3 & Solana development", tag: "Learning", icon: "code" },
  { title: "AI & technology", tag: "Learning", icon: "spark" },
  { title: "Environmental club & tree planting", tag: "Community", icon: "leaf" },
  {
    title: "EcoVision Fellowship (VI)",
    tag: "Community",
    icon: "leaf",
    note: "3-day fellowship by Eco Friend Global Movement, Nov 13\u201315, 2026.",
  },
  { title: "Continuous technical learning", tag: "Growth", icon: "growth" },
];
