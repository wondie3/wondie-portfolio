// Skills grouped for display (shown as a 2 x 2 grid: groups 1-2 on top, 3-4 below).
// icon = file name in public/images/skills (without .svg), color = badge color,
// dark = use dark text (for light badge colors).
export type Skill = { name: string; note?: string; icon?: string; color?: string; dark?: boolean };
export type SkillGroup = { title: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Full-Stack Web",
    items: [
      { name: "React", icon: "react", color: "#61DAFB", dark: true },
      { name: "Next.js", icon: "nextjs", color: "#000000" },
      { name: "Node.js", icon: "nodejs", color: "#5FA04E" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#06B6D4" },
      { name: "HTML", icon: "html", color: "#E34F26" },
      { name: "CSS", icon: "css", color: "#1572B6" },
    ],
  },
  {
    title: "Programming Languages",
    items: [
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E", dark: true },
      { name: "Python", icon: "python", color: "#3776AB" },
      { name: "Java", icon: "java", color: "#ED8B00" },
      { name: "C++", icon: "cplusplus", color: "#00599C" },
      { name: "SQL", icon: "sql", color: "#5B6B7A" },
    ],
  },
  {
    title: "Mobile & Desktop",
    items: [
      { name: "Flutter", icon: "flutter", color: "#02569B" },
      { name: "Qt", icon: "qt", color: "#41CD52", dark: true },
    ],
  },
  {
    title: "Databases, AI & Tools",
    items: [
      { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
      { name: "MySQL", icon: "mysql", color: "#4479A1" },
      { name: "SQLite", icon: "sqlite", color: "#003B57" },
      { name: "Gemini API", icon: "gemini", color: "#8E75B2" },
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#181717" },
      { name: "Vercel", icon: "vercel", color: "#000000" },
      { name: "VS Code", icon: "vscode", color: "#007ACC" },
    ],
  },
];
