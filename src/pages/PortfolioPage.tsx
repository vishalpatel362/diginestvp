import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DEMO_PROJECTS, type DemoProject } from '../data/portfolio';
import { ProjectCard } from '../components/ProjectCard';
import type { AppRoute } from '../components/Navbar';

interface PortfolioPageProps {
  onNavigate: (route: AppRoute) => void;
  onInspectProject: (project: DemoProject, mode: 'details' | 'demo') => void;
}

const FILTER_OPTIONS = [
  'All',
  'Hospitality & Dining',
  'Commerce & Retail',
  'Healthcare & Wellness',
  'Real Estate & Tech',
] as const;

export function PortfolioPage({ onNavigate, onInspectProject }: PortfolioPageProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_OPTIONS)[number]>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <div className="bg-[#06132B]">
      {/* Page Header */}
      <section className="border-b border-white/10 bg-[#0A1D3A]/45 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
            Demo Portfolio Showcase
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl text-balance">
            Industry-Specific Concept Websites Designed & Engineered by DigiNest.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAB5C5]">
            Explore eight distinct demonstration projects—each featuring its own visual palette, layout architecture, and interactive live preview. Every showcase below is clearly marked as a Demo Project created to illustrate DigiNest&apos;s capabilities.
          </p>

          {/* Interactive Filter Controls */}
          <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by industry">
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-[#E8B84A] text-[#06132B]'
                      : 'border border-white/15 bg-[#06132B] text-[#AAB5C5] hover:border-[#E8B84A]/50 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onInspect={onInspectProject}
              />
            ))}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-xl border border-white/10 bg-[#0A1D3A] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Want a Custom Website Built for Your Industry?
              </h2>
              <p className="mt-2 text-sm text-[#AAB5C5]">
                Share your requirements and we will design a custom digital presence tailored to your brand.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#E8B84A] px-6 py-3 text-sm font-semibold text-[#06132B] hover:bg-[#FFD77A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
