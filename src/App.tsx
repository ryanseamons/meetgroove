import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar, type RoutePath } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal, type ModalTopic } from './components/InquiryModal';
import { HomePage } from './pages/HomePage';
import { CardsExperiencePage } from './pages/CardsExperiencePage';
import { ToolkitPage } from './pages/ToolkitPage';
import { PartnerViewPage } from './pages/PartnerViewPage';
import { GuidesPage } from './pages/GuidesPage';
import { TeamsPage } from './pages/TeamsPage';
import { EssaysPage } from './pages/EssaysPage';
import { AboutPage } from './pages/AboutPage';

function resolveRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/cards' || clean === '/career-cards' || clean === '/getstarted') return '/cards';
  if (clean === '/tools' || clean === '/toolkit') return '/tools';
  if (clean === '/partner') return '/partner';
  if (clean === '/guides') return '/guides';
  if (clean === '/teams' || clean === '/workshops') return '/teams';
  if (clean === '/essays' || clean === '/writing') return '/essays';
  if (clean === '/about') return '/about';
  return '/';
}

const ROUTE_META: Record<RoutePath, { title: string; description: string }> = {
  '/': {
    title: 'Groove: Career Cards & Career Clarity Tools',
    description:
      'Try a free 10-card career values sample in about 2 minutes, or sort all 50 Career Cards in 15 minutes to bring clear words to your next 1:1.',
  },
  '/cards': {
    title: 'Career Cards Exercise | Groove',
    description:
      'Sort single-word career cards, narrow to your Top 5, map Needs Met vs. Needs Not Met, and build a 1-page Career Roadmap.',
  },
  '/tools': {
    title: 'Career Clarity Toolkit: Interactive Tools | Groove',
    description:
      'Five interactive browser tools built from your Top 5 cards: Field Guide, Redesign My Week, Offer Scorecard, Two-Week Test, and AI Prompt Pack.',
  },
  '/guides': {
    title: 'Career Conversation & Job Crafting Field Guides | Groove',
    description:
      'Plain, practical field guides for career conversations: Before You Quit, Career Cards Exercise, 4 Truths for Managers, Roadmap, and Upskilling.',
  },
  '/teams': {
    title: 'Career Cards for Managers, Teams & Workshops | Groove',
    description:
      'Give managers a practical 1:1 career conversation framework with no HR login. Manager Kit ($249) and 90-minute live team workshops.',
  },
  '/essays': {
    title: 'Career Essays & Notes | Groove',
    description:
      'Writing by Ryan Seamons on career fulfillment, personal prototyping, honest 1:1 conversations, and building engaging work.',
  },
  '/about': {
    title: 'About Groove & Ryan Seamons | Groove',
    description:
      'Built by Ryan Seamons (COO at Latitude; previously Degreed and LinkedIn founding L&D team). Why Groove started in 2020.',
  },
  '/partner': {
    title: 'Partner Table View | Groove Career Cards',
    description:
      'View a shared Groove Career Cards Needs Met map or join a live 2-person table for a 1:1 career conversation.',
  },
};

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => resolveRoute(window.location.pathname));
  const [modalTopic, setModalTopic] = useState<ModalTopic>(null);

  useEffect(() => {
    const onPop = () => setRoute(resolveRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute(
        'href',
        `https://meetgroove.com${route === '/' ? '/' : route}`,
      );
    }
  }, [route]);

  const navigate = (next: RoutePath) => {
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isTabletopRoute = route === '/cards' || route === '/partner';

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen flex flex-col ${
          isTabletopRoute
            ? 'bg-[#081b2e] text-[#f5f3ee]'
            : 'editorial-paper bg-[#FAF9F7] text-[#0A1D31]'
        }`}
      >
        <Navbar route={route} onNavigate={navigate} />

        <main className="flex-1">
          {route === '/' && <HomePage onNavigate={navigate} onOpenModal={setModalTopic} />}
          {route === '/cards' && (
            <CardsExperiencePage onNavigate={navigate} onOpenModal={setModalTopic} />
          )}
          {route === '/tools' && (
            <ToolkitPage onNavigate={navigate} onOpenModal={setModalTopic} />
          )}
          {route === '/partner' && <PartnerViewPage onNavigate={navigate} />}
          {route === '/guides' && <GuidesPage onNavigate={navigate} onOpenModal={setModalTopic} />}
          {route === '/teams' && <TeamsPage onNavigate={navigate} onOpenModal={setModalTopic} />}
          {route === '/essays' && <EssaysPage onNavigate={navigate} />}
          {route === '/about' && <AboutPage onNavigate={navigate} onOpenModal={setModalTopic} />}
        </main>

        <Footer onNavigate={navigate} />
        <InquiryModal topic={modalTopic} onClose={() => setModalTopic(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
