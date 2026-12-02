import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { LiveDemoModal } from './components/LiveDemoModal';
import { Navbar, type AppRoute } from './components/Navbar';
import type { DemoProject } from './data/portfolio';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';

const ROUTE_SEO: Record<AppRoute, { title: string; description: string }> = {
  '/': {
    title: 'DigiNest — Website Design, Development & AI Solutions Agency',
    description:
      'DigiNest builds modern websites, e-commerce platforms, and AI-powered digital experiences for businesses worldwide.',
  },
  '/services': {
    title: 'Our Services — DigiNest Website Design, Development & AI Agency',
    description:
      'Explore custom website design, business web development, e-commerce stores, AI solutions, landing pages, and website redesign services.',
  },
  '/portfolio': {
    title: 'Demo Portfolio — Industry Showcase by DigiNest',
    description:
      'Explore interactive concept websites across hospitality, e-commerce, healthcare, real estate, dining, fitness, technology, and wellness.',
  },
  '/about': {
    title: 'About DigiNest — Founder Vishal Patel & Global Agency Vision',
    description:
      'Learn about DigiNest, founder Vishal Patel, and our mission to deliver user-focused websites for businesses worldwide.',
  },
  '/testimonials': {
    title: 'Sample Testimonials — DigiNest Agency',
    description:
      'Illustrative sample testimonial layouts demonstrating how client project feedback is presented at DigiNest.',
  },
  '/contact': {
    title: 'Start Your Project — Contact DigiNest',
    description:
      'Submit a project inquiry or connect via WhatsApp and email with founder Vishal Patel to build your business website.',
  },
};

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (
    clean === '/' ||
    clean === '/services' ||
    clean === '/portfolio' ||
    clean === '/about' ||
    clean === '/testimonials' ||
    clean === '/contact'
  ) {
    return clean;
  }
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [inspectedProject, setInspectedProject] = useState<DemoProject | null>(null);
  const [inspectMode, setInspectMode] = useState<'details' | 'demo'>('demo');

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[currentRoute];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', seo.description);
    }
  }, [currentRoute]);

  const navigate = (route: AppRoute, serviceHint?: string) => {
    if (serviceHint) {
      setPreselectedService(serviceHint);
    }
    if (route !== currentRoute) {
      window.history.pushState({}, '', route);
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectProject = (project: DemoProject, mode: 'details' | 'demo') => {
    setInspectMode(mode);
    setInspectedProject(project);
  };

  const handleStartSimilar = (project: DemoProject) => {
    const serviceGuess =
      project.industry === 'E-commerce'
        ? 'E-commerce Website'
        : project.industry === 'Technology'
        ? 'AI Solutions'
        : 'Business Website';
    setInspectedProject(null);
    navigate('/contact', serviceGuess);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#06132B] text-white">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentRoute === '/' && (
              <HomePage onNavigate={navigate} onInspectProject={handleInspectProject} />
            )}
            {currentRoute === '/services' && <ServicesPage onNavigate={navigate} />}
            {currentRoute === '/portfolio' && (
              <PortfolioPage onNavigate={navigate} onInspectProject={handleInspectProject} />
            )}
            {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
            {currentRoute === '/testimonials' && <TestimonialsPage onNavigate={navigate} />}
            {currentRoute === '/contact' && (
              <ContactPage preselectedService={preselectedService} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
      <FloatingActions />

      <LiveDemoModal
        project={inspectedProject}
        initialMode={inspectMode}
        onClose={() => setInspectedProject(null)}
        onStartSimilar={handleStartSimilar}
      />
    </div>
  );
}
