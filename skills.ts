// List only what you actually know, e.g. items: ["Item one", "Item two"]
export type SkillGroup = {
  title: string;
  icon: "code" | "web" | "database" | "tools" | "design";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { title: "Programming & Development", icon: "code", items: ["Java", "Python", "JavaScript", "PHP"] },
  { title: "Web Development", icon: "web", items: ["HTML5", "CSS3", "Responsive Design"] },
  { title: "Database", icon: "database", items: ["MySQL", "SQL", "Database Design", "ERD"] },
  { title: "UI/UX & System Design", icon: "design", items: ["Figma", "Wireframing", "Prototyping", "DFD", "Flowcharts"] },
  { title: "Tools", icon: "tools", items: ["VS Code", "GitHub", "Android Studio", "Draw.io"] },
];
