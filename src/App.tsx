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

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => resolveRoute(window.location.pathname));
  const [modalTopic, setModalTopic] = useState<ModalTopic>(null);

  useEffect(() => {
    const onPop = () => setRoute(resolveRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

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
            : 'editorial-paper bg-[#F4EFE6] text-[#0D1F33]'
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
