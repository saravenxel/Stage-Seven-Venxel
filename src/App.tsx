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

const SUB_ROUTES: Exclude<RoutePath, '/'>[] = [
  '/about',
  '/projects',
  '/contact',
  '/studio',
  '/privacy',
  '/cookies',
  '/legal',
  '/terms',
];

const REDIRECT_STORAGE_KEY = 'stage_seven_spa_redirect';

function parseLocation(pathname: string): { basePrefix: string; route: RoutePath } {
  const cleaned = pathname.replace(/\/+$/, '') || '/';

  if (cleaned === '/') {
    return { basePrefix: '', route: '/' };
  }

  for (const subRoute of SUB_ROUTES) {
    if (cleaned === subRoute) {
      return { basePrefix: '', route: subRoute };
    }
    if (cleaned.endsWith(subRoute)) {
      return {
        basePrefix: cleaned.slice(0, cleaned.length - subRoute.length),
        route: subRoute,
      };
    }
  }

  // Treat unknown single-segment prefix (e.g. /repo-name on GitHub Pages) as basePrefix for Home
  return { basePrefix: cleaned, route: '/' };
}

function buildCleanUrl(basePrefix: string, route: RoutePath): string {
  if (route === '/') {
    return basePrefix ? `${basePrefix}/` : '/';
  }
  return `${basePrefix}${route}`;
}

function resolveInitialNavigation(): { basePrefix: string; route: RoutePath } {
  if (typeof window === 'undefined') {
    return { basePrefix: '', route: '/' };
  }

  // Restore clean URL after a static-host 404.html fallback redirect
  try {
    const pendingRedirect = window.sessionStorage.getItem(REDIRECT_STORAGE_KEY);
    if (pendingRedirect) {
      window.sessionStorage.removeItem(REDIRECT_STORAGE_KEY);
      const parsed = parseLocation(pendingRedirect);
      const cleanUrl = buildCleanUrl(parsed.basePrefix, parsed.route);
      window.history.replaceState(null, '', cleanUrl);
      return parsed;
    }
  } catch {
    // Ignore storage access errors in restricted modes
  }

  const parsed = parseLocation(window.location.pathname);

  // Clean up any legacy #/route links automatically without reloading
  if (window.location.hash.startsWith('#/')) {
    const hashRoute = window.location.hash.slice(1).replace(/\/+$/, '') || '/';
    const matched = SUB_ROUTES.find((r) => r === hashRoute) ?? '/';
    const cleanUrl = buildCleanUrl(parsed.basePrefix, matched);
    window.history.replaceState(null, '', cleanUrl);
    return { basePrefix: parsed.basePrefix, route: matched };
  }

  return parsed;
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
  const [navState, setNavState] = useState<{ basePrefix: string; route: RoutePath }>(
    resolveInitialNavigation,
  );
  const currentPath = navState.route;
  const basePrefix = navState.basePrefix;

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);
  const [cookiePrefsOpen, setCookiePrefsOpen] = useState(false);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const syncRoute = () => {
      setNavState((prev) => {
        const parsed = parseLocation(window.location.pathname);
        return {
          basePrefix: parsed.basePrefix || prev.basePrefix,
          route: parsed.route,
        };
      });
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', syncRoute);
    return () => window.removeEventListener('popstate', syncRoute);
  }, []);

  const navigate = useCallback(
    (path: RoutePath, prefillTopic?: string) => {
      if (prefillTopic) {
        setContactTopic(prefillTopic);
      }
      setMenuOpen(false);
      setSelectedProject(null);

      const targetUrl = buildCleanUrl(basePrefix, path);
      if (window.location.pathname !== targetUrl || window.location.hash) {
        window.history.pushState({}, '', targetUrl);
      }
      setNavState({ basePrefix, route: path });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [basePrefix],
  );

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
