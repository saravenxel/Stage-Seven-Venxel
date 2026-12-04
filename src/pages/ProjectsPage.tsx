import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { TextReveal } from '../components/TextReveal';
import { PROJECTS, ProjectCategory, ProjectItem, RoutePath } from '../data/studioData';

interface ProjectsPageProps {
  onNavigate: (path: RoutePath) => void;
  onSelectProject: (project: ProjectItem) => void;
}

type FilterOption = 'ALL' | ProjectCategory;

const FILTERS: FilterOption[] = ['ALL', 'BRANDING', 'DIGITAL', 'EDITORIAL', 'MOTION'];

export function ProjectsPage({ onNavigate, onSelectProject }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('ALL');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'ALL') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const formattedCount = String(filteredProjects.length).padStart(2, '0');
  const formattedTotal = String(PROJECTS.length).padStart(2, '0');

  return (
    <div className="bg-white text-black">
      {/* 1. ARCHIVE HEADER */}
      <section className="pt-36 md:pt-48 pb-14 md:pb-20 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-6">ARCHIVE — 2024–2026</p>
              <TextReveal
                as="h1"
                mode="words"
                immediate
                staggerMs={55}
                text="Selected Works"
                className="font-editorial-display text-[clamp(3.25rem,9.5vw,8.75rem)] leading-[0.9] tracking-[-0.05em] text-black"
              />
            </div>

            <div className="font-editorial-mono text-[#737373] md:pb-3 shrink-0">
              SHOWING <span className="text-black">{formattedCount}</span> / {formattedTotal}{' '}
              COMMISSIONS
            </div>
          </div>
        </div>
      </section>

      {/* 2. MINIMALIST FILTER BAR */}
      <section aria-label="Filter projects by discipline" className="border-b border-hairline px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8 md:gap-x-10 py-4 sm:py-5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === 'ALL'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === filter).length;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`relative py-2 font-editorial-mono text-[12px] sm:text-[14px] whitespace-nowrap transition-editorial ${
                  isActive ? 'text-black' : 'text-[#737373] hover:text-black'
                }`}
              >
                <span>
                  {filter} ({String(count).padStart(2, '0')})
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[1px] bg-black"
                  style={{
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left center',
                    transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. FULL PROJECT GRID */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-24">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM INQUIRY BANNER */}
      <section className="py-28 md:py-40 px-6 md:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto flex flex-col items-start gap-10">
          <p className="font-editorial-mono text-[#737373]">NEW COMMISSIONS</p>
          <TextReveal
            as="h2"
            mode="words"
            text="Have a project in mind?"
            className="font-editorial-display text-[clamp(2.75rem,7.5vw,7rem)] leading-[0.9] tracking-[-0.05em] text-black max-w-4xl"
          />
          <div className="pt-2 w-full sm:w-auto">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-6 sm:px-8 py-4 text-[15px] sm:text-[16px] font-medium text-center transition-editorial hover:bg-white hover:text-black"
            >
              <span>Initiate a Conversation</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
