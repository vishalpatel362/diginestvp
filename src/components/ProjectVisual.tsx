import { useState } from 'react';
import type { DemoProject } from '../data/portfolio';

interface ProjectVisualProps {
  project: DemoProject;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative flex flex-col overflow-hidden bg-[#040E21] ${className}`}
    >
      {/* Realistic Minimal Browser Window Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#07152D] px-3 py-1.5 text-[10px] text-[#AAB5C5]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
        <span className="truncate font-mono-data text-[10px] text-[#AAB5C5]/90">
          {project.previewDomain}
        </span>
        <span className="text-[9px] font-semibold uppercase tracking-wider text-[#FFD77A]">
          Demo
        </span>
      </div>

      {/* Live Website Hero Composition Inside Thumbnail */}
      <div className="relative flex-1 overflow-hidden">
        {!imgFailed ? (
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{ backgroundColor: project.palette.bg }}
          />
        )}

        {/* Measured Contrast Scrim for Crisp Website Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30"
        />

        {/* Mini Website Navbar + Hero Overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4">
          <div className="flex items-center justify-between text-[10px] text-white/90">
            <span className="font-display font-bold tracking-tight">{project.name}</span>
            <span className="hidden sm:inline text-white/70">Overview · Services · Book</span>
          </div>

          <div className="space-y-2">
            <h4 className="max-w-[85%] font-display text-sm font-bold leading-snug text-white sm:text-base">
              {project.heroTitle}
            </h4>
            <span
              className="inline-block rounded px-2.5 py-1 text-[10px] font-semibold"
              style={{
                backgroundColor: project.palette.accent,
                color:
                  project.slug === 'urbancart' ||
                  project.slug === 'medicare-plus' ||
                  project.slug === 'bloombeauty' ||
                  project.slug === 'estatepro'
                    ? '#FFFFFF'
                    : '#06132B',
              }}
            >
              {project.heroCta}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
