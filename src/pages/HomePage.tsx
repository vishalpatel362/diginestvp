import { useRef, useState } from 'react';
import { ArrowRight, Globe, Layers, ShieldCheck, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { AGENCY_INFO } from '../data/agency';
import { DEMO_PROJECTS, type DemoProject } from '../data/portfolio';
import { CORE_SERVICES } from '../data/services';
import { SAMPLE_TESTIMONIALS } from '../data/testimonials';
import type { AppRoute } from '../components/Navbar';
import { ProjectCard } from '../components/ProjectCard';

interface HomePageProps {
  onNavigate: (route: AppRoute, preselectedService?: string) => void;
  onInspectProject: (project: DemoProject, mode: 'details' | 'demo') => void;
}

export function HomePage({ onNavigate, onInspectProject }: HomePageProps) {
  const [heroVideoMuted, setHeroVideoMuted] = useState(true);
  const [servicesPosterFailed, setServicesPosterFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const featuredProjects = DEMO_PROJECTS.filter((p) => p.featuredOnHome).slice(0, 6);

  const toggleMute = () => {
    const nextMuted = !heroVideoMuted;
    setHeroVideoMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#06132B]">
        <div aria-hidden="true" className="architectural-grid pointer-events-none absolute inset-0 opacity-60" />
        <div aria-hidden="true" className="gold-radial-glow pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Left Copy Anchor */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium tracking-wide text-[#FFD77A]">
                {AGENCY_INFO.credibilityStatement}
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.1 }}
              >
                Transform Your Business Into a Powerful Digital Experience.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#AAB5C5] sm:text-lg">
                We design and develop high-performing websites and intelligent digital solutions that help businesses stand out, connect with customers and grow worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8B84A] px-6 py-3 text-sm font-semibold text-[#06132B] transition-colors duration-150 hover:bg-[#FFD77A] cursor-pointer whitespace-nowrap"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-[#0A1D3A]/60 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#E8B84A] hover:text-[#FFD77A] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Our Work</span>
                </button>
              </div>

              <p className="mt-8 text-xs text-[#AAB5C5]">
                Serving clients across United States · United Kingdom · Canada · Australia · UAE · India
              </p>
            </div>

            {/* Right Visual Showcase: DigiNest Intro Video */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col justify-center lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-xl border border-[#E8B84A]/30 bg-[#0A1D3A] shadow-2xl">
                <div className="relative aspect-square max-h-[460px] w-full bg-[#040E21]">
                  <video
                    ref={videoRef}
                    src="/assets/aistudio/diginest_intro_video_c410698a.mp4"
                    poster="/assets/aistudio/Post1_Services_e3962979.png"
                    autoPlay
                    muted={heroVideoMuted}
                    loop
                    playsInline
                    controls
                    aria-label="DigiNest Digital Agency Introduction Video"
                    className="h-full w-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={heroVideoMuted ? 'Unmute intro video' : 'Mute intro video'}
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#06132B]/85 px-3 py-1.5 text-xs font-semibold text-[#FFD77A] backdrop-blur-md hover:border-[#E8B84A] cursor-pointer"
                  >
                    {heroVideoMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    <span>{heroVideoMuted ? 'Unmute' : 'Sound On'}</span>
                  </button>
                </div>

                <div className="border-t border-white/10 bg-[#06132B] px-5 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#FFD77A]">DigiNest Agency Reel</p>
                      <p className="mt-0.5 text-xs text-[#AAB5C5]">
                        Web Design · Development · AI Solutions · Creative Media
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E8B84A]/40 bg-[#0A1D3A] px-3 py-1.5 text-xs font-semibold text-[#FFD77A] hover:border-[#E8B84A] cursor-pointer whitespace-nowrap"
                    >
                      <span>View Services</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW (Asymmetric Editorial Grid + Services Showcase Poster) */}
      <section className="border-b border-white/10 bg-[#06132B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
                Core Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Digital Services Engineered for Business Growth
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD77A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[#E8B84A]/25 bg-[#0A1D3A]">
              {!servicesPosterFailed ? (
                <img
                  src="/assets/aistudio/Post1_Services_e3962979.png"
                  alt="DigiNest Our Services showcase featuring Website Design, Website Development, UGC Videos, YouTube Thumbnail Design, Business Websites, Landing Pages, Website Redesign, and AI Solutions"
                  referrerPolicy="no-referrer"
                  onError={() => setServicesPosterFailed(true)}
                  className="w-full object-cover"
                />
              ) : (
                <div className="aspect-square flex items-center justify-center p-8 text-center">
                  <span className="font-display text-xl font-bold text-[#FFD77A]">DigiNest Services Overview</span>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {CORE_SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`group flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A1D3A] p-7 transition-colors duration-200 hover:border-[#E8B84A]/50 ${
                  idx === 0 || idx === 3 ? 'lg:bg-[#0A1D3A]' : ''
                }`}
              >
                <div>
                  <span className="font-mono-data text-xs font-medium text-[#E8B84A]">
                    {service.number}.
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C5]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="text-xs font-semibold text-white hover:text-[#FFD77A] transition-colors cursor-pointer"
                  >
                    Service Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', service.serviceCategory)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#FFD77A] hover:underline cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE DIGINEST */}
      <section className="border-b border-white/10 bg-[#0A1D3A]/45 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
                Why Choose DigiNest
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
                Thoughtful Design Meets Reliable Engineering.
              </h2>
              <p className="text-sm leading-relaxed text-[#AAB5C5]">
                Led by founder Vishal Patel, DigiNest partners directly with ambitious businesses worldwide to craft digital experiences without unnecessary agency friction.
              </p>
              <div className="space-y-3 pt-2 text-sm text-white/90">
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-[#E8B84A] shrink-0" />
                  <span>International collaboration across time zones</span>
                </div>
                <div className="flex items-center gap-3">
                  <Layers className="h-4 w-4 text-[#E8B84A] shrink-0" />
                  <span>Custom architecture — never rigid cookie-cutter templates</span>
                </div>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-[#E8B84A] shrink-0" />
                  <span>Practical AI capabilities integrated cleanly</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#E8B84A] shrink-0" />
                  <span>Transparent scoping & dependable delivery</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {AGENCY_INFO.whyChooseUs.map((item) => (
                <div
                  key={item.number}
                  className="rounded-xl border border-white/10 bg-[#06132B] p-6"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-data text-xs font-semibold text-[#E8B84A]">
                      {item.number}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#AAB5C5]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO (6 Demo Projects) */}
      <section className="border-b border-white/10 bg-[#06132B] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
                Featured Demo Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Concept Showcase Across Global Industries
              </h2>
              <p className="mt-3 text-sm text-[#AAB5C5]">
                Each concept below is an illustrative demonstration project built by DigiNest to show industry-specific design direction and interactive capability.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white hover:border-[#E8B84A] hover:text-[#FFD77A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View All 8 Demo Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onInspect={onInspectProject}
              />
            ))}
          </div>

          {/* Portfolio CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#E8B84A]/30 bg-[#0A1D3A] p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                Have a Project in Mind? Let&apos;s Build It Together.
              </h3>
              <p className="mt-1.5 text-sm text-[#AAB5C5]">
                Tell us about your business goals and receive a clear, tailored proposal.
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

      {/* 5. ILLUSTRATIVE TESTIMONIALS TEASER */}
      <section className="bg-[#0A1D3A]/35 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8B84A]">
                Sample Testimonials – Illustrative Only
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Built for Real-World Client Confidence
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#AAB5C5]">
                The cards below are illustrative placeholder examples demonstrating how verified client feedback is presented once projects launch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/testimonials')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFD77A] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View Testimonials Section</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SAMPLE_TESTIMONIALS.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#06132B] p-6"
              >
                <p className="text-sm leading-relaxed text-[#AAB5C5]">
                  &ldquo;{item.feedback}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8B84A]/30 bg-[#0A1D3A] font-display text-xs font-bold text-[#FFD77A]">
                      {item.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.customerName}</p>
                      <p className="text-xs text-[#AAB5C5]">
                        {item.businessName} · {item.projectType}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
