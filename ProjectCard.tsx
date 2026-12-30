import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Github, ImageIcon } from "lucide-react";
import type { Project } from "@/data/projects";
import { Tags } from "./ui";

export default function ProjectCard({ project, thumb }: { project: Project; thumb: string | null }) {
  return (
    <article className="card group relative flex h-full flex-col gap-4 transition hover:-translate-y-1 hover:border-accent">
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-lg border border-line bg-bg">
        {thumb ? (
          <Image src={thumb} alt={`${project.name} thumbnail`} fill sizes="(max-width: 768px) 100vw, 500px" className="object-cover" />
        ) : (
          <ImageIcon className="text-muted" aria-hidden />
        )}
      </div>
      <p className="text-sm text-accent">{project.category}</p>
      <h2 className="font-display text-2xl font-bold">{project.name}</h2>
      <p className="text-sm text-muted">{project.summary}</p>
      <div>
        <h3 className="mb-2 text-xs font-medium">Technologies</h3>
        <Tags items={project.technologies} />
      </div>
      <div className="mt-auto flex flex-wrap gap-3">
        {/* The stretched link makes the whole card clickable. */}
        <Link className="btn btn-primary after:absolute after:inset-0" href={`/projects/${project.slug}`}>
          View Details <ArrowRight size={16} aria-hidden />
        </Link>
        {project.demo && (
          <a className="btn relative z-10" href={project.demo} target="_blank" rel="noreferrer">
            <ExternalLink size={16} aria-hidden /> Live Demo
          </a>
        )}
        {project.repo && (
          <a className="btn relative z-10" href={project.repo} target="_blank" rel="noreferrer">
            <Github size={16} aria-hidden /> GitHub
          </a>
        )}
      </div>
    </article>
  );
}
