import { useCallback, useEffect, useState } from 'react';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { DifferenceCursor } from './components/DifferenceCursor';
import { Footer } from './components/Footer';
import { NavigationHeader } from './components/NavigationHeader';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem, RoutePath } from './data/studioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPages';
import { ProjectsPage } from './pages/ProjectsPage';
import { StudioPage } from './pages/StudioPage';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/projects',
  '/contact',
  '/studio',
  '/privacy',
  '/cookies',
  '/legal',
  '/terms',
];

function normalizePath(raw: string): RoutePath {
  const withoutHash = raw.replace(/^#/, '');
  const cleaned = withoutHash.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

function getCurrentRoute(): RoutePath {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash) {
    return normalizePath(window.location.hash);
  }
  return normalizePath(window.location.pathname);
}

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': 'Stage Seven — Creative Direction & Editorial Design Studio',
  '/about': 'About Us — Stage Seven',
  '/projects': 'Selected Works — Stage Seven',
  '/contact': 'Contact — Stage Seven',
  '/studio': 'The Studio (Coming Soon) — Stage Seven',
  '/privacy': 'Privacy Policy — Stage Seven',
  '/cookies': 'Cookie Policy — Stage Seven',
  '/legal': 'Impressum — Stage Seven',
  '/terms': 'Terms & Conditions — Stage Seven',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(getCurrentRoute);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPath(getCurrentRoute());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = useCallback((path: RoutePath, prefillTopic?: string) => {
    if (prefillTopic) {
      setContactTopic(prefillTopic);
    }
    setMenuOpen(false);
    setSelectedProject(null);

    const targetHash = `#${path}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isLegalRoute =
    currentPath === '/privacy' ||
    currentPath === '/cookies' ||
    currentPath === '/legal' ||
    currentPath === '/terms';

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <DifferenceCursor />

      <NavigationHeader
        currentPath={currentPath}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onNavigate={(path) => navigate(path)}
      />

      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage
            onNavigate={(path) => navigate(path)}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
        {currentPath === '/projects' && (
          <ProjectsPage
            onNavigate={(path) => navigate(path)}
            onSelectProject={setSelectedProject}
          />
        )}
        {currentPath === '/contact' && (
          <ContactPage
            initialTopic={contactTopic}
            onNavigate={(path) => navigate(path)}
          />
        )}
        {currentPath === '/studio' && <StudioPage onNavigate={(path) => navigate(path)} />}
        {isLegalRoute && (
          <LegalPage
            route={currentPath}
            onNavigate={(path) => navigate(path)}
            onOpenCookiePreferences={() => setCookiePrefsOpen(true)}
          />
        )}
      </main>

      <Footer
        onNavigate={(path) => navigate(path)}
        onOpenCookiePreferences={() => setCookiePrefsOpen(true)}
      />

      <CookieConsentBanner
        preferencesOpen={cookiePrefsOpen}
        onOpenPreferences={() => setCookiePrefsOpen(true)}
        onClosePreferences={() => setCookiePrefsOpen(false)}
        onNavigate={(path) => navigate(path)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateContact={navigate}
      />
    </div>
  );
}
