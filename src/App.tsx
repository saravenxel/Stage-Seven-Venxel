import { useCallback, useEffect, useState } from 'react';
import { DifferenceCursor } from './components/DifferenceCursor';
import { Footer } from './components/Footer';
import { NavigationHeader } from './components/NavigationHeader';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem, RoutePath } from './data/studioData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { StudioPage } from './pages/StudioPage';

const VALID_ROUTES: RoutePath[] = ['/', '/about', '/projects', '/contact', '/studio'];

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as RoutePath)) {
    return cleaned as RoutePath;
  }
  return '/';
}

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': 'Stage Seven — Creative Direction & Editorial Design Studio',
  '/about': 'About Us — Stage Seven',
  '/projects': 'Selected Works — Stage Seven',
  '/contact': 'Contact — Stage Seven',
  '/studio': 'The Studio (Coming Soon) — Stage Seven',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: RoutePath, prefillTopic?: string) => {
    if (prefillTopic) {
      setContactTopic(prefillTopic);
    }
    setMenuOpen(false);
    setSelectedProject(null);

    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
        {currentPath === '/contact' && <ContactPage initialTopic={contactTopic} />}
        {currentPath === '/studio' && <StudioPage onNavigate={(path) => navigate(path)} />}
      </main>

      <Footer onNavigate={(path) => navigate(path)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigateContact={navigate}
      />
    </div>
  );
}
