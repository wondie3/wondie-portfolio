// Skills grouped for display. icon = file name in public/images/skills (without .svg),
// color = badge color, dark = use dark text (for light badge colors).
export type Skill = { name: string; note?: string; icon?: string; color?: string; dark?: boolean };
export type SkillGroup = { title: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend & Web Development",
    items: [
      { name: "HTML", icon: "html", color: "#E34F26" },
      { name: "CSS", icon: "css", color: "#1572B6" },
      { name: "JavaScript", icon: "javascript", color: "#F7DF1E", dark: true },
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "React", icon: "react", color: "#61DAFB", dark: true },
      { name: "Next.js", icon: "nextjs", color: "#000000" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#06B6D4" },
      { name: "Node.js", icon: "nodejs", color: "#5FA04E" },
    ],
  },
  {
    title: "Programming Languages",
    items: [
      { name: "C++", icon: "cplusplus", color: "#00599C" },
      { name: "Java", icon: "java", color: "#ED8B00" },
      { name: "SQL", icon: "sql", color: "#5B6B7A" },
      { name: "Python", icon: "python", color: "#3776AB", note: "learning" },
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
    title: "Databases & Tools",
    items: [
      { name: "MySQL", icon: "mysql", color: "#4479A1" },
      { name: "SQLite", icon: "sqlite", color: "#003B57" },
      { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
      { name: "Git", icon: "git", color: "#F05032" },
      { name: "GitHub", icon: "github", color: "#181717" },
      { name: "VS Code", icon: "vscode", color: "#007ACC" },
    ],
  },
];
