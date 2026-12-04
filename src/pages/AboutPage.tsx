import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { TextReveal } from '../components/TextReveal';
import {
  CAPABILITIES,
  CLIENTS_AND_RECOGNITION,
  RoutePath,
  STUDIO_IMAGES,
  STUDIO_PRINCIPLES,
  TEAM_MEMBERS,
} from '../data/studioData';

interface AboutPageProps {
  onNavigate: (path: RoutePath, prefillTopic?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [openIndex, setOpenIndex] = useState<string>('01');
  const [studioImgError, setStudioImgError] = useState(false);

  return (
    <div className="bg-white text-black">
      {/* 1. EDITORIAL HERO */}
      <section className="pt-36 md:pt-48 pb-20 md:pb-28 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <p className="font-editorial-mono text-[#737373] mb-6">ABOUT US — PRACTICE</p>
          <TextReveal
            as="h1"
            mode="words"
            immediate
            staggerMs={55}
            text="Design with Discipline"
            className="font-editorial-display text-[clamp(3.25rem,9.5vw,8.75rem)] leading-[0.9] tracking-[-0.05em] text-black max-w-5xl"
          />

          <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4 font-editorial-mono text-[#737373]">
              FOUNDED 2015 · NEW YORK / ZURICH
            </div>
            <div className="md:col-span-8">
              <p className="text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.02em] text-[#525252] max-w-3xl">
                Stage Seven is an independent creative direction and design studio led by senior partners. We
                build enduring visual identities, editorial monographs, and digital platforms rooted
                in architectural clarity, restrained typography, and tactile craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & SERVICES ACCORDION */}
      <section className="py-24 md:py-36 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-4">01 — CAPABILITIES</p>
              <TextReveal
                as="h2"
                mode="words"
                text="Services & Scope"
                className="font-editorial-display text-[clamp(2.25rem,4.5vw,4rem)] text-black"
              />
            </div>
            <p className="text-[15px] text-[#525252] max-w-sm">
              Select a discipline to inspect our typical deliverables and engagement cadence.
            </p>
          </div>

          <div className="border-t border-hairline">
            {CAPABILITIES.map((capability) => {
              const isOpen = openIndex === capability.index;
              return (
                <div key={capability.index} className="border-b border-hairline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenIndex(isOpen ? '' : capability.index)
                    }
                    className="w-full py-7 md:py-9 flex items-center justify-between gap-6 text-left group transition-editorial"
                  >
                    <div className="flex items-baseline gap-6 md:gap-12">
                      <span className="font-editorial-mono text-[#737373] shrink-0">
                        {capability.index}
                      </span>
                      <span className="font-editorial-display text-[clamp(1.75rem,3.5vw,3.25rem)] tracking-[-0.04em] text-black transition-editorial group-hover:translate-x-2">
                        {capability.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-8 shrink-0">
                      <span className="hidden md:inline font-editorial-mono text-[#737373]">
                        {capability.timeline}
                      </span>
                      <span
                        aria-hidden="true"
                        className="relative flex h-6 w-6 items-center justify-center"
                        style={{
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                          transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        <span className="absolute h-[1px] w-full bg-black" />
                        <span className="absolute h-full w-[1px] bg-black" />
                      </span>
                    </div>
                  </button>

                  <div
                    className="overflow-hidden"
                    style={{
                      display: 'grid',
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      transition: 'grid-template-rows 550ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div className="min-h-0">
                      <div className="pb-10 md:pl-[76px] grid grid-cols-1 md:grid-cols-12 gap-8">
                        <p className="md:col-span-6 text-[17px] leading-[1.6] text-[#525252]">
                          {capability.summary}
                        </p>
                        <div className="md:col-span-6 flex flex-col gap-3">
                          <p className="font-editorial-mono text-[#737373]">DELIVERABLES</p>
                          <p className="text-[15px] text-black leading-[1.7]">
                            {capability.deliverables.join(' · ')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Section CTA */}
          <div className="mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="text-[16px] text-[#525252]">
              Need detailed case studies, process outlines, and retainer structures?
            </p>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact', 'BRANDING');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-5 sm:px-7 py-4 text-[14px] sm:text-[15px] font-medium text-center transition-editorial hover:bg-white hover:text-black"
            >
              <span>Request a Capabilities Deck</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      {/* 3. STUDIO ETHOS & VISUALS */}
      <section className="py-24 md:py-36 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Asymmetrical Grayscale Studio Photo */}
          <div className="lg:col-span-5">
            <div
              data-cursor="expand"
              className="group relative h-full min-h-[420px] lg:min-h-[600px] overflow-hidden bg-[#F5F5F5]"
              style={{
                borderTopRightRadius: '100px',
                borderBottomLeftRadius: '40px',
              }}
            >
              {!studioImgError ? (
                <img
                  src={STUDIO_IMAGES.aboutSpace}
                  alt="Stage Seven New York daylight studio space with south-facing windows and cyclorama wall"
                  referrerPolicy="no-referrer"
                  onError={() => setStudioImgError(true)}
                  className="editorial-media-img h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#141414] text-white font-editorial-mono">
                  SOHO STUDIO — NYC
                </div>
              )}
            </div>
          </div>

          {/* Principles & Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-12">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-4">02 — STUDIO ETHOS</p>
              <TextReveal
                as="h2"
                mode="words"
                text="Small by design. Senior in execution."
                className="font-editorial-display text-[clamp(2.25rem,4.2vw,3.75rem)] text-black"
              />
              <p className="mt-6 text-[17px] leading-[1.6] text-[#525252] max-w-xl">
                We do not hand commissions down to junior layers. Every client collaborates directly
                with our creative directors and principal engineers—keeping feedback loops sharp and
                output uncompromising.
              </p>
            </div>

            <div className="border-t border-hairline">
              {STUDIO_PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="py-6 border-b border-hairline grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-3 font-editorial-mono text-black font-medium">
                    {item.metric}
                  </span>
                  <div className="sm:col-span-9 space-y-1.5">
                    <h3 className="text-[20px] font-bold tracking-[-0.03em] leading-snug text-black">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#525252] leading-[1.6]">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <a
                href="#/projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/projects');
                }}
                className="editorial-underline-link text-[17px] font-medium text-black shrink-0"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TEAM PROFILES (04 PARTNERS) */}
      <section id="studio-team" className="scroll-mt-24 py-24 md:py-36 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-14 border-b border-hairline">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-4">03 — LEADERSHIP</p>
              <TextReveal
                as="h2"
                mode="words"
                text="The People"
                className="font-editorial-display text-[clamp(2.25rem,4.5vw,4rem)] text-black"
              />
            </div>
            <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
              04 SENIOR PARTNERS · ZURICH &amp; NEW YORK
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-20">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.id} className="group flex flex-col">
                <div
                  data-cursor="expand"
                  className="relative aspect-[3/4] sm:aspect-[4/4] w-full overflow-hidden rounded-[8px] bg-[#F5F5F5]"
                >
                  <img
                    src={member.image}
                    alt={member.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="editorial-media-img h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-6 pt-5 border-t border-hairline flex flex-col gap-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-editorial-mono text-[12px] sm:text-[13px] text-[#737373]">
                      {member.index} · {member.location}
                    </span>
                    <span className="font-editorial-mono text-[12px] sm:text-[13px] text-black">
                      {member.role}
                    </span>
                  </div>

                  <h3 className="text-[26px] sm:text-[30px] font-bold tracking-[-0.04em] leading-tight text-black">
                    {member.name}
                  </h3>

                  <p className="text-[16px] leading-[1.6] text-[#525252]">{member.bio}</p>

                  <p className="pt-2 font-editorial-mono text-[12px] text-[#737373]">
                    {member.specialties.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT LIST & RECOGNITION */}
      <section className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-4">04 — INDEX</p>
              <TextReveal
                as="h2"
                mode="words"
                text="Selected Clients & Honors"
                className="font-editorial-display text-[clamp(2.25rem,4.5vw,4rem)] text-black"
              />
            </div>
            <p className="font-editorial-mono text-[#737373]">CULTURE · ARCHITECTURE · COMMERCE</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-hairline">
            {CLIENTS_AND_RECOGNITION.map((entry) => (
              <div
                key={`${entry.name}-${entry.year}`}
                className="p-7 md:p-8 border-r border-b border-hairline flex flex-col justify-between gap-8 transition-editorial hover:bg-[#FAFAFA]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-editorial-mono text-[#737373]">{entry.discipline}</span>
                  <span className="font-editorial-mono text-black">{entry.year}</span>
                </div>
                <p className="text-[22px] font-bold tracking-[-0.03em] leading-tight text-black">
                  {entry.name}
                </p>
              </div>
            ))}
          </div>

          {/* Section CTA */}
          <div className="mt-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-12 border-t border-hairline">
            <h3 className="font-editorial-display text-[clamp(1.75rem,3.5vw,3rem)] text-black">
              Ready to shape your next chapter?
            </h3>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-6 sm:px-8 py-4 text-[14px] sm:text-[15px] font-medium text-center transition-editorial hover:bg-white hover:text-black"
            >
              <span>Let&apos;s Build Together</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
