import { ArrowUpRight, Eye } from 'lucide-react';
import type { DemoProject } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: DemoProject;
  onInspect: (project: DemoProject, mode: 'details' | 'demo') => void;
}

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0A1D3A] transition-colors duration-200 hover:border-[#E8B84A]/45">
      <button
        type="button"
        onClick={() => onInspect(project, 'demo')}
        aria-label={`Open ${project.name} live demo`}
        className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B84A]"
      >
        <ProjectVisual project={project} className="aspect-[16/10] w-full" />
      </button>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Unboxed zero-pill metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#AAB5C5]">
            <span className="font-medium text-[#FFD77A]">{project.label}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
          </div>

          <h3 className="mt-2 font-display text-xl font-bold text-white">{project.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#AAB5C5]">{project.shortDescription}</p>

          <p className="mt-4 font-mono-data text-xs text-[#AAB5C5]/80">
            {project.techStack.join(' / ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
          {project.hasLiveDemo && (
            <button
              type="button"
              onClick={() => onInspect(project, 'demo')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8B84A] px-3.5 py-2 text-xs font-semibold text-[#06132B] transition-colors hover:bg-[#FFD77A] cursor-pointer whitespace-nowrap"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onInspect(project, 'details')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E8B84A] hover:text-[#FFD77A] cursor-pointer whitespace-nowrap"
          >
            <span>Project Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
