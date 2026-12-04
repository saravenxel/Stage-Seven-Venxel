import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { AmbientHeroBackdrop } from '../components/AmbientHeroBackdrop';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectVisual } from '../components/ProjectVisual';
import { TextReveal } from '../components/TextReveal';
import { MARQUEE_PROJECTS, PROJECTS, ProjectItem, RoutePath, TEAM_MEMBERS } from '../data/studioData';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
  onSelectProject: (project: ProjectItem) => void;
}

function getMarqueeRadiusStyle(variant?: 'a' | 'b' | 'c'): React.CSSProperties {
  if (variant === 'a') {
    return { borderTopLeftRadius: '100px' };
  }
  if (variant === 'b') {
    return { borderTopRightRadius: '100px', borderBottomLeftRadius: '40px' };
  }
  return { borderRadius: '40px' };
}

export function HomePage({ onNavigate, onSelectProject }: HomePageProps) {
  const featuredProjects = PROJECTS.filter((project) => project.featured);
  const marqueeLoop = [...MARQUEE_PROJECTS, ...MARQUEE_PROJECTS];

  const scrollToSelectedWorks = () => {
    const target = document.getElementById('featured-projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white text-black">
      {/* 1. MAIN HERO (Ambient Monochrome Video/Motion Backdrop) */}
      <section className="relative min-h-[90vh] w-full flex flex-col items-center justify-center px-6 md:px-12 pt-32 pb-24 overflow-hidden bg-[#0A0A0A] text-white">
        <AmbientHeroBackdrop />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-col items-center text-center">
          <p className="font-editorial-mono text-[12px] sm:text-[14px] text-white/70 mb-6">
            NEW YORK · ZURICH — EDITORIAL STUDIO
          </p>

          <TextReveal
            as="h1"
            mode="chars"
            immediate
            staggerMs={42}
            text="Stage Seven"
            className="font-editorial-display text-[clamp(3.25rem,11vw,11rem)] font-bold tracking-[-0.05em] leading-[1.02] text-white max-w-full"
          />

          <p className="mt-8 max-w-2xl text-[18px] sm:text-[22px] md:text-[24px] font-normal tracking-[-0.02em] leading-[1.4] text-white/80">
            Independent creative direction crafting disciplined brand architectures, editorial
            publications, and digital platforms.
          </p>

          <div className="mt-12 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10">
            <button
              type="button"
              onClick={scrollToSelectedWorks}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-white/30 bg-white text-black px-6 sm:px-7 py-4 text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-center transition-editorial hover:bg-transparent hover:text-white hover:border-white"
            >
              <span>Explore Selected Works</span>
              <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </button>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="editorial-underline-link text-[15px] sm:text-[16px] font-medium text-white shrink-0"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. INFINITE PROJECT MARQUEE */}
      <section aria-label="Selected visual index" className="pt-20 md:pt-28 pb-12 border-b border-hairline">
        <div className="marquee-container w-full overflow-hidden">
          <div className="marquee-track flex items-stretch gap-6 md:gap-8 pr-6 md:pr-8">
            {marqueeLoop.map((project, idx) => {
              const radiusPattern: ('a' | 'b' | 'c')[] = ['a', 'b', 'c'];
              const assignedPattern = radiusPattern[idx % 3];
              return (
                <button
                  key={`${project.id}-${idx}`}
                  type="button"
                  data-cursor="expand"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open ${project.title}`}
                  className="group relative flex-none w-[240px] sm:w-[290px] md:w-[330px] aspect-[5/7] overflow-hidden bg-[#F5F5F5] text-left"
                  style={getMarqueeRadiusStyle(assignedPattern)}
                >
                  <ProjectVisual project={project} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-editorial group-hover:opacity-100"
                  />
                  <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between text-white opacity-0 translate-y-2 transition-editorial group-hover:opacity-100 group-hover:translate-y-0">
                    <div>
                      <p className="text-[18px] font-bold tracking-[-0.03em] leading-tight">
                        {project.title}
                      </p>
                      <p className="font-editorial-mono text-[12px] text-white/75 mt-1">
                        {project.category} · {project.year}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={1.5} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section CTA Bar underneath marquee */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-12">
          <div className="pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
              CURATED VISUAL INDEX — 2024–2026
            </span>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="editorial-underline-link font-editorial-mono text-[12px] sm:text-[14px] text-black w-fit"
            >
              <span>View Full Archive (24)</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL STATEMENT */}
      <section className="py-28 md:py-44 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <div className="md:col-span-3">
            <p className="font-editorial-mono text-[#737373]">01 — PHILOSOPHY</p>
          </div>

          <div className="md:col-span-9 space-y-12">
            <TextReveal
              as="h2"
              mode="words"
              staggerMs={32}
              text="We remove what obscures meaning until only structure, light, and conviction remain."
              className="font-editorial-display text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[0.95] tracking-[-0.05em] text-black max-w-4xl"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 max-w-3xl">
              <p className="text-[17px] text-[#525252] leading-[1.6]">
                Operating as a tight multidisciplinary practice, Stage Seven partners with cultural
                institutions, architectural publishers, and design-led founders to craft systems
                that endure beyond seasonal noise.
              </p>
              <div className="flex flex-col justify-between items-start gap-6">
                <p className="text-[17px] text-[#525252] leading-[1.6]">
                  Every grid, material texture, and motion curve is calibrated to command quiet
                  authority across physical print and digital space.
                </p>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="editorial-underline-link text-[16px] font-medium text-black shrink-0"
                >
                  <span>Read About Our Ethos</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Team Portraits Strip (Grayscale -> Full Color + Name & Role on Hover) */}
        <div className="max-w-[1440px] mx-auto mt-20 md:mt-28 pt-14 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373] mb-3">
                THE COLLECTIVE — 04 PARTNERS
              </p>
              <h3 className="font-editorial-display text-[clamp(1.75rem,3.2vw,2.75rem)] text-black">
                People Behind Stage Seven
              </h3>
            </div>
            <a
              href="#/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="editorial-underline-link font-editorial-mono text-[12px] sm:text-[14px] text-black w-fit"
            >
              <span>Meet the Team</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {TEAM_MEMBERS.map((member) => (
              <button
                key={member.id}
                type="button"
                data-cursor="expand"
                onClick={() => onNavigate('/about')}
                aria-label={`${member.name} — ${member.role}`}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-[8px] bg-[#F5F5F5] text-left focus-visible:outline-black"
              >
                <img
                  src={member.image}
                  alt={member.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="editorial-media-img h-full w-full object-cover object-top"
                />

                {/* Hover scrim & Name / Role slide-up reveal */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 transition-editorial group-hover:opacity-100 group-focus-visible:opacity-100"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-6 text-white opacity-0 translate-y-3 transition-editorial group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                  <p className="font-editorial-mono text-[11px] text-white/75 mb-1.5">
                    {member.index} · {member.location}
                  </p>
                  <p className="text-[20px] font-bold tracking-[-0.03em] leading-tight text-white">
                    {member.name}
                  </p>
                  <p className="mt-1 text-[14px] text-white/85 leading-snug">
                    {member.role}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECT GRID */}
      <section id="featured-projects" className="scroll-mt-24 py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-14 border-b border-hairline">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-4">02 — SELECTED WORKS</p>
              <TextReveal
                as="h2"
                mode="words"
                text="Featured Commissions"
                className="font-editorial-display text-[clamp(2.25rem,5.5vw,5rem)] text-black"
              />
            </div>
            <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
              06 FEATURED OF 24 ARCHIVED
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-20">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </div>

          {/* Centered Large Editorial Link */}
          <div className="mt-24 pt-14 border-t border-hairline flex justify-center">
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="group inline-flex items-center justify-center gap-3 sm:gap-4 font-editorial-display text-[clamp(1.75rem,4.5vw,4rem)] text-black pb-2 border-b border-black transition-editorial hover:opacity-60 text-center"
            >
              <span>See All Projects</span>
              <ArrowUpRight
                className="h-6 w-6 sm:h-8 sm:w-8 md:h-11 md:w-11 shrink-0 transition-editorial group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </section>

      {/* 5. CONTACT CTA SECTION */}
      <section className="border-t border-hairline py-24 md:py-36 px-6 md:px-12 bg-white text-black">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
              03 — NEW COMMISSIONS · ACCEPTING Q1/Q2 PROJECTS
            </p>
            <TextReveal
              as="h2"
              mode="words"
              staggerMs={38}
              text="Have a project in mind? Let's shape it together."
              className="font-editorial-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.05em] text-black max-w-4xl"
            />
            <p className="text-[17px] text-[#525252] leading-[1.6] max-w-xl">
              From comprehensive brand systems and editorial monographs to flagship digital
              platforms, our senior partners collaborate directly with you from day one.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-5">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-6 sm:px-8 py-4 text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-center transition-editorial hover:bg-white hover:text-black"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>

            <a
              href="mailto:studio@stageseven.com"
              className="editorial-underline-link font-editorial-mono text-[12px] sm:text-[14px] text-[#525252] hover:text-black"
            >
              <span>studio@stageseven.com</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* 6. STUDIO RENTAL TEASER BANNER */}
      <section className="border-t border-hairline bg-[#0A0A0A] text-white">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
              PHYSICAL SPACE — COMING SOON · SOHO, NEW YORK
            </p>
            <h2 className="font-editorial-display text-[clamp(2rem,4.2vw,3.75rem)] text-white leading-[0.95]">
              The Stage Seven Daylight Rental Studio.
            </h2>
            <p className="text-[17px] text-white/70 leading-[1.6]">
              A 2,400 sq ft south-facing production loft featuring a 24 ft cyclorama wall, in-house
              grip &amp; lighting, and acoustic treatment for editorial photography and film.
            </p>
          </div>

          <div className="w-full sm:w-auto shrink-0">
            <a
              href="/studio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/studio');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-white/30 bg-white text-black px-6 sm:px-8 py-4 text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-center transition-editorial hover:bg-transparent hover:text-white hover:border-white"
            >
              <span>Join the Studio Waitlist</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
