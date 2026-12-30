"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { categories, type Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

type Item = { project: Project; thumb: string | null };

export default function ProjectGrid({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState("All Projects");
  const used = categories.filter((c) => items.some((i) => i.project.category === c));
  const shown = items.filter((i) => filter === "All Projects" || i.project.category === filter);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {["All Projects", ...used].map((c) => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c} className={`btn ${filter === c ? "btn-primary" : ""}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map(({ project, thumb }) => (
          <motion.div key={project.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <ProjectCard project={project} thumb={thumb} />
          </motion.div>
        ))}
      </div>
    </>
  );
}
