import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/studioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      data-cursor="expand"
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left focus-visible:outline-black"
        aria-label={`Inspect case study: ${project.title} (${project.category}, ${project.year})`}
      >
        {/* 4:3 Image Container with 8px radius, grayscale -> color + 1.05x scale, 10% black hover overlay, top-right arrow */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[#F5F5F5]">
          <ProjectVisual project={project} />

          {/* Hover-triggered 10% black overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 transition-editorial group-hover:opacity-100"
          />

          {/* Top-right ArrowUpRight icon sliding/fading in on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 translate-y-2 -translate-x-2 transition-editorial group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"
          >
            <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
          </div>
        </div>

        {/* Bottom metadata row separated by 1px solid rgba(0,0,0,0.1) border-top */}
        <div className="mt-5 pt-4 border-t border-hairline flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-[24px] font-bold tracking-[-0.04em] leading-[1.1] text-black transition-editorial group-hover:translate-x-1">
            {project.title}
          </h3>

          <div className="flex items-center gap-3 font-editorial-mono text-[#737373] shrink-0">
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-black">{project.year}</span>
          </div>
        </div>
      </button>
    </article>
  );
}
