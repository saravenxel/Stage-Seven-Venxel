import { ArrowUpRight } from 'lucide-react';
import { RoutePath, SOCIAL_LINKS } from '../data/studioData';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  onOpenCookiePreferences: () => void;
}

export function Footer({ onNavigate, onOpenCookiePreferences }: FooterProps) {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 md:pt-28 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14 md:gap-10">
          {/* Cols 1-2: Oversized brand mark, bio, primary CTA */}
          <div className="md:col-span-2 flex flex-col justify-between gap-10">
            <div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="inline-block font-editorial-display text-[clamp(3rem,6.5vw,5.5rem)] leading-[0.9] tracking-[-0.05em] text-white transition-editorial hover:opacity-75"
                aria-label="Stage Seven — Home"
              >
                Stage Seven
              </a>
              <p className="mt-6 max-w-md text-[16px] leading-[1.6] tracking-[-0.01em] text-white/70">
                An independent editorial creative studio shaping disciplined brand systems,
                digital architecture, art direction, and kinetic film for cultural and commercial
                leaders.
              </p>
            </div>

            <div className="w-full sm:w-auto">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-white/25 px-5 sm:px-6 py-3.5 text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-white text-center transition-editorial hover:bg-white hover:text-black hover:border-white"
              >
                <span>Book a Discovery Call</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Col 3: SOCIALS */}
          <div className="flex flex-col gap-6">
            <h3 className="font-editorial-mono text-[#737373] font-normal">SOCIALS</h3>
            <ul className="flex flex-col gap-3.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-underline-link text-[16px] text-white/85 hover:text-white"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: CONTACT */}
          <div className="flex flex-col gap-6">
            <h3 className="font-editorial-mono text-[#737373] font-normal">CONTACT</h3>
            <div className="flex flex-col gap-4 text-[16px] text-white/85">
              <a
                href="mailto:studio@stageseven.com"
                className="hover:text-white transition-editorial w-fit"
              >
                studio@stageseven.com
              </a>
              <p className="text-white/60 leading-[1.6]">
                468 Broome St, Floor 4
                <br />
                SoHo, New York, NY 10013
              </p>
              <p className="text-white/60 leading-[1.6]">
                Talstrasse 82, 8001 Zurich
              </p>
              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="editorial-underline-link text-[15px] text-white"
                >
                  <span>Start an Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between text-[13px] sm:text-[14px] text-white/55">
          <p className="tabular-nums">© 2026 Stage Seven. All rights reserved.</p>
          <nav
            aria-label="Legal and policy links"
            className="flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <a
              href="#/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="hover:text-white transition-editorial"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <a
              href="#/cookies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cookies');
              }}
              className="hover:text-white transition-editorial"
            >
              Cookie Policy
            </a>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <a
              href="#/legal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/legal');
              }}
              className="hover:text-white transition-editorial"
            >
              Impressum
            </a>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <a
              href="#/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-white transition-editorial"
            >
              Terms
            </a>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="hover:text-white transition-editorial underline underline-offset-4"
            >
              Cookie Settings
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
