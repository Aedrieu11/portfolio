import { Code2, Database, Globe, PenTool, Wrench } from "lucide-react";
import type { SkillGroup } from "@/data/skills";
import { Tags } from "./ui";

const icons = { code: Code2, web: Globe, database: Database, tools: Wrench, design: PenTool };

export default function SkillCard({ group }: { group: SkillGroup }) {
  const Icon = icons[group.icon];
  return (
    <div className="card h-full">
      <Icon className="mb-4 text-accent" aria-hidden />
      <h3 className="mb-3 font-display font-semibold">{group.title}</h3>
      <Tags items={group.items} />
    </div>
  );
}
