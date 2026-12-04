import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TextReveal } from '../components/TextReveal';
import { RoutePath, STUDIO_IMAGES, STUDIO_SPECS } from '../data/studioData';

interface StudioPageProps {
  onNavigate: (path: RoutePath) => void;
}

export function StudioPage({ onNavigate }: StudioPageProps) {
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistError, setWaitlistError] = useState('');
  const [joined, setJoined] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleWaitlistSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!waitlistEmail.trim() || !waitlistEmail.includes('@')) {
      setWaitlistError('Enter a valid email address to receive launch priority.');
      return;
    }
    setWaitlistError('');
    setJoined(true);
  };

  return (
    <div className="bg-white text-black">
      {/* 1. COMING SOON HERO */}
      <section className="min-h-[85vh] flex flex-col justify-between pt-36 md:pt-44 pb-16 md:pb-24 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] w-full mx-auto my-auto">
          <p className="font-editorial-mono text-[#737373] mb-8">
            PHYSICAL SPACE — COMING SOON
          </p>

          <TextReveal
            as="h1"
            mode="chars"
            immediate
            staggerMs={42}
            text="The Studio"
            className="font-editorial-display text-[clamp(3.25rem,11vw,11rem)] font-bold leading-[1.02] tracking-[-0.05em] text-black"
          />

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[20px] md:text-[24px] leading-[1.45] tracking-[-0.02em] text-[#525252]">
                An architectural daylight production and photography rental studio in SoHo, New
                York—purpose-built for editorial campaigns, fashion lookbooks, still life, and
                intimate cinema.
              </p>
              <p className="font-editorial-mono text-black">
                OPENING AUTUMN 2026 · 468 BROOME ST, FLOOR 4
              </p>
            </div>

            <div className="lg:col-span-6">
              <div
                data-cursor="expand"
                className="group relative aspect-[16/9] w-full overflow-hidden bg-[#F5F5F5]"
                style={{ borderTopLeftRadius: '72px' }}
              >
                {!imgError ? (
                  <img
                    src={STUDIO_IMAGES.aboutSpace}
                    alt="Preview of the upcoming Stage Seven daylight photography rental loft in SoHo"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="editorial-media-img h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0A0A0A] text-white font-editorial-mono">
                    SOHO DAYLIGHT LOFT — AUTUMN 2026
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPACE SPECIFICATIONS PREVIEW (3-Column Hairline Grid) */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <p className="font-editorial-mono text-[#737373] mb-4">SPECIFICATIONS</p>
              <h2 className="font-editorial-display text-[clamp(2rem,4vw,3.5rem)] text-black">
                Architectural &amp; Technical Overview
              </h2>
            </div>
            <p className="font-editorial-mono text-[#737373]">FULL &amp; HALF-DAY BOOKINGS</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-hairline">
            {STUDIO_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="p-8 md:p-10 border-r border-b border-hairline flex flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <p className="font-editorial-mono text-[#737373]">{spec.label}</p>
                  <p className="font-editorial-display text-[clamp(1.75rem,2.6vw,2.5rem)] text-black tabular-nums">
                    {spec.value}
                  </p>
                </div>
                <p className="text-[15px] text-[#525252] leading-[1.6]">{spec.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EARLY ACCESS / WAITLIST CAPTURE */}
      <section className="py-24 md:py-36 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-editorial-mono text-[#737373]">EARLY ACCESS WAITLIST</p>
            <h2 className="font-editorial-display text-[clamp(2.25rem,4.5vw,4rem)] text-black">
              Reserve launch booking priority.
            </h2>
            <p className="text-[17px] text-[#525252] leading-[1.6] max-w-lg">
              Founding waitlist members receive our floor plan PDF, lighting equipment manifest, and
              priority access to introductory studio rates before public booking opens.
            </p>
          </div>

          <div className="lg:col-span-6">
            {joined ? (
              <div className="border border-black p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-editorial-mono text-black">
                    <Check className="h-4 w-4" strokeWidth={1.5} />
                    <span>WAITLIST CONFIRMED</span>
                  </div>
                  <p className="text-[16px] text-[#525252]">
                    {waitlistEmail} is registered for launch notification and private walkthrough
                    invitations.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} noValidate className="space-y-4">
                <label
                  htmlFor="studio-waitlist-email"
                  className="block font-editorial-mono text-[#737373]"
                >
                  EMAIL ADDRESS
                </label>
                <div className="flex flex-col md:flex-row lg:flex-col xl:flex-row items-stretch border border-black">
                  <input
                    id="studio-waitlist-email"
                    type="email"
                    required
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    placeholder="producer@agency.com"
                    className="min-w-0 flex-1 bg-white px-5 py-4 text-[16px] text-black placeholder:text-[#737373]/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-3 bg-black text-white px-5 sm:px-6 py-4 text-[14px] sm:text-[15px] font-medium text-center border-t md:border-t-0 md:border-l lg:border-t lg:border-l-0 xl:border-t-0 xl:border-l border-black transition-editorial hover:bg-white hover:text-black"
                  >
                    <span>Notify Me at Launch</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  </button>
                </div>
                {waitlistError ? (
                  <p role="alert" className="text-[14px] text-black">
                    {waitlistError}
                  </p>
                ) : null}
                <p className="text-[13px] leading-[1.5] text-[#737373]">
                  Used solely to notify you at studio launch. See our{' '}
                  <a
                    href="#/privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/privacy');
                    }}
                    className="text-black underline underline-offset-4 hover:opacity-65 transition-editorial"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. NAVIGATION CTA */}
      <section className="py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/projects');
            }}
            className="editorial-underline-link text-[16px] sm:text-[18px] font-medium text-black"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>Return to Main Portfolio</span>
          </a>

          <span className="hidden sm:inline font-editorial-mono text-[#737373]">
            STAGE SEVEN · NYC
          </span>
        </div>
      </section>
    </div>
  );
}
