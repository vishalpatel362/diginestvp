import { useEffect, useState } from 'react';
import { ArrowRight, Check, Monitor, Smartphone, X } from 'lucide-react';
import type { DemoProject } from '../data/portfolio';
import { DemoSitePreview } from './DemoSitePreview';
import { ProjectVisual } from './ProjectVisual';

interface LiveDemoModalProps {
  project: DemoProject | null;
  initialMode: 'details' | 'demo';
  onClose: () => void;
  onStartSimilar: (project: DemoProject) => void;
}

export function LiveDemoModal({
  project,
  initialMode,
  onClose,
  onStartSimilar,
}: LiveDemoModalProps) {
  const [mode, setMode] = useState<'details' | 'demo'>(initialMode);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setMode(initialMode);
    setViewport('desktop');
  }, [project, initialMode]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#06132B] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0A1D3A] px-5 py-3.5">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#AAB5C5]">
              <span className="font-semibold text-[#FFD77A]">{project.label}</span>
              <span aria-hidden="true">·</span>
              <span>{project.industry}</span>
            </div>
            <h2 id="demo-modal-title" className="font-display text-lg font-bold text-white sm:text-xl">
              {project.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-white/10 bg-[#06132B] p-1">
              <button
                type="button"
                onClick={() => setMode('demo')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'demo' ? 'bg-[#E8B84A] text-[#06132B]' : 'text-[#AAB5C5] hover:text-white'
                }`}
              >
                Live Demo
              </button>
              <button
                type="button"
                onClick={() => setMode('details')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'details' ? 'bg-[#E8B84A] text-[#06132B]' : 'text-[#AAB5C5] hover:text-white'
                }`}
              >
                Project Details
              </button>
            </div>

            {mode === 'demo' && (
              <div className="hidden sm:inline-flex rounded-lg border border-white/10 bg-[#06132B] p-1">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  aria-label="Desktop preview"
                  className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                    viewport === 'desktop' ? 'bg-white/15 text-[#FFD77A]' : 'text-[#AAB5C5] hover:text-white'
                  }`}
                >
                  <Monitor className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  aria-label="Mobile preview"
                  className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                    viewport === 'mobile' ? 'bg-white/15 text-[#FFD77A]' : 'text-[#AAB5C5] hover:text-white'
                  }`}
                >
                  <Smartphone className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#AAB5C5] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {mode === 'details' ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-5">
                <ProjectVisual
                  project={project}
                  className="aspect-[16/10] w-full rounded-xl border border-white/10"
                />
                <div className="rounded-xl border border-white/10 bg-[#0A1D3A] p-5">
                  <h3 className="font-display text-sm font-semibold text-white">Dedicated Color Palette</h3>
                  <div className="mt-3 grid grid-cols-4 gap-3">
                    {Object.entries(project.palette).map(([key, hex]) => (
                      <div key={key} className="space-y-1.5">
                        <div
                          className="h-10 w-full rounded-md border border-white/15"
                          style={{ backgroundColor: hex }}
                        />
                        <p className="text-[11px] capitalize text-[#AAB5C5]">{key}</p>
                        <p className="font-mono-data text-[11px] text-white">{hex}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFD77A]">Project Overview</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB5C5]">{project.overview}</p>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFD77A]">Design Approach</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB5C5]">{project.designApproach}</p>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFD77A]">Features & Functionalities</h3>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-white/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B84A]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFD77A]">Technology Stack</h3>
                  <p className="mt-2 text-sm font-mono-data text-[#AAB5C5]">
                    {project.techStack.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#AAB5C5]">
                    Concept demonstration by DigiNest
                  </p>
                  <button
                    type="button"
                    onClick={() => onStartSimilar(project)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E8B84A] px-4 py-2.5 text-sm font-semibold text-[#06132B] hover:bg-[#FFD77A] cursor-pointer whitespace-nowrap"
                  >
                    <span>Request Similar Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div
                className={`w-full overflow-hidden rounded-xl border border-white/15 shadow-2xl transition-all duration-200 ${
                  viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-full'
                }`}
              >
                {/* Browser Address Bar */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0A1D3A] px-4 py-2 text-xs text-[#AAB5C5]">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <div className="rounded bg-[#06132B] px-3 py-1 font-mono-data text-[11px] text-white/85">
                    https://{project.previewDomain}
                  </div>
                  <span className="font-mono-data text-[11px] text-[#FFD77A]">Demo Project</span>
                </div>

                <DemoSitePreview project={project} onRequestSimilar={() => onStartSimilar(project)} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
