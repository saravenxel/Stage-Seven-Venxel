import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RoutePath } from '../data/studioData';

interface NavigationHeaderProps {
  currentPath: RoutePath;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onNavigate: (path: RoutePath) => void;
}

const MENU_ITEMS: { label: string; suffix?: string; path: RoutePath; index: string }[] = [
  { index: '01', label: 'Home', path: '/' },
  { index: '02', label: 'About Us', path: '/about' },
  { index: '03', label: 'Projects', path: '/projects' },
  { index: '04', label: 'Contact', path: '/contact' },
  { index: '05', label: 'Studio', suffix: '[Coming Soon]', path: '/studio' },
];

export function NavigationHeader({
  currentPath,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onNavigate,
}: NavigationHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [currentPath]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        onCloseMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, onCloseMenu]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (path: RoutePath) => {
    onCloseMenu();
    onNavigate(path);
  };

  const isDarkSurfaceAtTop = currentPath === '/';
  const isSolidWhite = scrolled && !menuOpen;
  const headerToneClasses = menuOpen
    ? 'bg-transparent text-white border-transparent'
    : isSolidWhite
      ? 'bg-white text-black border-hairline'
      : isDarkSurfaceAtTop
        ? 'bg-transparent text-white border-transparent'
        : 'bg-transparent text-black border-transparent';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[9000] flex items-center justify-between px-6 py-4 md:px-12 md:py-5 border-b transition-editorial ${headerToneClasses}`}
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="text-[22px] sm:text-[24px] font-bold tracking-[-0.05em] leading-none whitespace-nowrap shrink-0 transition-editorial hover:opacity-70"
          aria-label="Stage Seven — Return to Home"
        >
          Stage Seven
        </a>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-controls="studio-fullscreen-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative flex h-11 w-11 items-center justify-center shrink-0"
        >
          <span
            className="relative block h-6 w-6"
            style={{
              transform: menuOpen ? 'rotate(45deg)' : 'rotate(0deg)',
              transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="absolute top-1/2 left-0 block h-[1px] w-full -translate-y-1/2 bg-current" />
            <span className="absolute top-0 left-1/2 block h-full w-[1px] -translate-x-1/2 bg-current" />
          </span>
        </button>
      </header>

      <div
        id="studio-fullscreen-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        className="fixed inset-0 z-[8500] overflow-y-auto bg-[#0A0A0A] text-white flex flex-col justify-between px-6 pt-24 pb-10 md:px-12 md:pt-32 md:pb-12"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transform: menuOpen ? 'translate3d(0, 0%, 0)' : 'translate3d(0, -3%, 0)',
          transition:
            'opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <nav className="my-auto max-w-[1440px] w-full mx-auto">
          <ul className="border-t border-white/10">
            {MENU_ITEMS.map((item, idx) => {
              const isActive = currentPath === item.path;
              return (
                <li
                  key={item.path}
                  className="border-b border-white/10 overflow-hidden"
                >
                  <a
                    href={item.path}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.path);
                    }}
                    className="group flex items-baseline justify-between gap-4 py-4 md:py-5 transition-editorial hover:pl-3 md:hover:pl-4"
                    style={{
                      transform: menuOpen ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 100%, 0)',
                      transition: `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${menuOpen ? 80 + idx * 65 : 0}ms, padding-left 500ms cubic-bezier(0.16, 1, 0.3, 1)`,
                    }}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 md:gap-x-8 min-w-0">
                      <span className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373] shrink-0">
                        {item.index}
                      </span>
                      <span
                        className={`font-editorial-display text-[clamp(2rem,6.5vw,5.75rem)] tracking-[-0.05em] leading-[0.98] transition-editorial ${
                          isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                        }`}
                      >
                        {item.label}
                      </span>
                      {item.suffix ? (
                        <span className="font-editorial-mono text-[11px] sm:text-[14px] text-[#737373]">
                          {item.suffix}
                        </span>
                      ) : null}
                    </div>

                    <span className="hidden sm:inline-block font-editorial-mono text-[#737373] group-hover:text-white transition-editorial shrink-0">
                      {isActive ? 'CURRENT' : 'VIEW'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="max-w-[1440px] w-full mx-auto pt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
              NEW YORK — ZURICH
            </p>
            <p className="text-[15px] text-white/70">studio@stageseven.com</p>
          </div>

          <a
            href="/contact"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-white/25 bg-white text-black px-6 sm:px-7 py-4 text-[15px] font-medium tracking-[-0.02em] transition-editorial hover:bg-[#0A0A0A] hover:text-white hover:border-white"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </>
  );
}
