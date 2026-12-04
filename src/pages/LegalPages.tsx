import { ArrowLeft, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { TextReveal } from '../components/TextReveal';
import { RoutePath } from '../data/studioData';

interface LegalSection {
  index: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
}

interface LegalPageConfig {
  path: '/privacy' | '/cookies' | '/legal' | '/terms';
  kicker: string;
  title: string;
  subtitle: string;
  statusNote: string;
  sections: LegalSection[];
  showCookieControls?: boolean;
}

const LEGAL_TABS: { label: string; path: '/privacy' | '/cookies' | '/legal' | '/terms' }[] = [
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Cookie Policy', path: '/cookies' },
  { label: 'Impressum', path: '/legal' },
  { label: 'Terms & Conditions', path: '/terms' },
];

const LEGAL_DOCUMENTS: Record<'/privacy' | '/cookies' | '/legal' | '/terms', LegalPageConfig> = {
  '/privacy': {
    path: '/privacy',
    kicker: 'LEGAL 01 — DATENSCHUTZERKLÄRUNG / POLITIQUE DE CONFIDENTIALITÉ',
    title: 'Privacy Policy',
    subtitle:
      'Placeholder legal draft structured for the Swiss Federal Act on Data Protection (nLPD). Replace bracketed fields with final approved legal text prior to commercial launch.',
    statusNote: 'PLACEHOLDER CONTENT · SWISS nLPD TEMPLATE · LAST UPDATED DEC 2026',
    sections: [
      {
        index: '01',
        heading: 'Data Controller (Responsable del tratamiento)',
        paragraphs: [
          '[PLACEHOLDER — Insert full legal entity name or responsible individual name, e.g., Stage Seven GmbH / Titular Legal.]',
          '[PLACEHOLDER — Complete Swiss physical postal address: Street, Number, Postal Code, City, Switzerland.]',
          'Direct Privacy Contact: [studio@stageseven.com] · Phone: [+41 44 555 01 48].',
        ],
      },
      {
        index: '02',
        heading: 'Contact & Waitlist Form Data',
        paragraphs: [
          '[PLACEHOLDER — Detail every field collected via the Contact and Studio Waitlist forms (name, email address, project category, budget range, message content, and optional marketing consent).]',
          '[PLACEHOLDER — Specify exact processing purposes (responding to project inquiries, preparing commercial proposals, managing studio waitlist notifications) and retention periods (e.g., deleted upon completion or statutory retention period).]',
        ],
      },
      {
        index: '03',
        heading: 'Third-Party Tools (TPA) & Meta Pixel / Conversions API',
        paragraphs: [
          '[PLACEHOLDER — Explicitly list all third-party analytics platforms (e.g., Google Analytics / Plausible / Hotjar) and Meta Platforms Ireland Ltd. / Meta Platforms, Inc. (Meta Pixel and Meta Conversions API).]',
          '[PLACEHOLDER — Explain categories of data processed when the user opts in: IP address, browser metadata, pages visited, interaction behavior, and conversion events, strictly gated behind prior opt-in consent via our Cookie Consent Manager.]',
        ],
      },
      {
        index: '04',
        heading: 'International Data Transfers',
        paragraphs: [
          '[PLACEHOLDER — Declare recipient countries outside Switzerland and the EEA—specifically the United States for Meta and cloud/analytics vendors.]',
          '[PLACEHOLDER — Specify applicable legal safeguards recognized under the Swiss nLPD, such as certification under the Swiss-U.S. Data Privacy Framework (DPF) and/or EU Standard Contractual Clauses (SCCs) adapted for Switzerland.]',
        ],
      },
      {
        index: '05',
        heading: 'Rights of Data Subjects',
        paragraphs: [
          '[PLACEHOLDER — Explain how visitors and clients may exercise their rights under the nLPD: right of access, rectification, deletion, data portability, objection, and withdrawal of marketing/cookie consent at any time.]',
        ],
        list: [
          'Access & Information — Request confirmation of personal data processed.',
          'Rectification & Erasure — Request correction or deletion of stored records.',
          'Consent Withdrawal — Revoke cookie or newsletter/Meta audience consent at any time without retroactive effect.',
        ],
      },
      {
        index: '06',
        heading: 'Security & Governance Notice (nLPD)',
        paragraphs: [
          '[PLACEHOLDER — Outline technical and organizational security measures (TLS encryption, access controls, data minimization) and internal governance assigned to the designated responsible person in accordance with Swiss data protection obligations.]',
        ],
      },
    ],
  },
  '/cookies': {
    path: '/cookies',
    kicker: 'LEGAL 02 — COOKIE POLICY & CONSENT MANAGEMENT (CMP)',
    title: 'Cookie Policy',
    subtitle:
      'Placeholder legal text detailing essential cookies, pre-blocked analytics, and Meta Pixel opt-in consent controls aligned with Swiss nLPD and advertising platform requirements.',
    statusNote: 'PLACEHOLDER CONTENT · OPT-IN PRE-BLOCKING ACTIVE',
    showCookieControls: true,
    sections: [
      {
        index: '01',
        heading: 'What Are Cookies & Similar Technologies',
        paragraphs: [
          '[PLACEHOLDER — Brief explanation of browser cookies, local storage entries, and pixel tags used to maintain site functionality and—only upon explicit user opt-in—measure audience reach and campaign conversions.]',
        ],
      },
      {
        index: '02',
        heading: 'Categories Used on Stage Seven',
        paragraphs: [
          '[PLACEHOLDER — Define each cookie category clearly before replacing with final vendor list:]',
        ],
        list: [
          '01. Essential Technical Storage (Always Active) — Stores your consent preference (stage_seven_cookie_consent_v1) and core UI state.',
          '02. Third-Party Analytics / TPA (Opt-In Required) — Blocked by default until explicit acceptance. [List analytics vendor and retention window here.]',
          '03. Marketing & Meta Pixel / Conversions API (Opt-In Required) — Blocked by default until explicit acceptance. [List _fbp / _fbc identifiers, Meta Ireland / Meta US transfer details, and retention window here.]',
        ],
      },
      {
        index: '03',
        heading: 'Prior Opt-In & Equal-Ease Rejection',
        paragraphs: [
          '[PLACEHOLDER — Confirm that non-essential tracking scripts are technically prevented from firing prior to user consent, and that visitors can accept, reject, or adjust granular preferences with equal ease at any time using the button below or the Footer link.]',
        ],
      },
      {
        index: '04',
        heading: 'Provider & Retention Schedule (Placeholder Table)',
        paragraphs: [
          '[PLACEHOLDER — Insert final provider inventory: cookie name, provider, purpose, legal basis / opt-in category, and expiration duration (e.g., session, 90 days, 12 months).]',
        ],
      },
    ],
  },
  '/legal': {
    path: '/legal',
    kicker: 'LEGAL 03 — IMPRESSUM / MENTIONS LÉGALES',
    title: 'Impressum',
    subtitle:
      'Mandatory commercial identification notice under Swiss unfair competition law (LCD / UWG). Replace all placeholder fields with verified company registration details.',
    statusNote: 'PLACEHOLDER CONTENT · SWISS COMMERCIAL NOTICE',
    sections: [
      {
        index: '01',
        heading: 'Responsible Entity (Empresa / Titular)',
        paragraphs: [
          'Legal Name: [PLACEHOLDER — Stage Seven GmbH / Full Name of Legal Entity or Sole Proprietor]',
          'Authorized Representatives: [PLACEHOLDER — Name(s) of Managing Director(s) / Responsible Individual]',
        ],
      },
      {
        index: '02',
        heading: 'Physical Postal Address',
        paragraphs: [
          '[PLACEHOLDER — Complete street address in Switzerland (P.O. Box alone is not sufficient):]',
          'Talstrasse 82, 8001 Zurich, Switzerland [REPLACE WITH OFFICIAL REGISTERED ADDRESS]',
        ],
      },
      {
        index: '03',
        heading: 'Direct Contact Channels',
        paragraphs: [
          'Email: studio@stageseven.com [REPLACE IF DIFFERENT]',
          'Telephone: +41 44 555 01 48 [REPLACE WITH OFFICIAL STUDIO NUMBER]',
        ],
      },
      {
        index: '04',
        heading: 'Commercial Register & UID Number',
        paragraphs: [
          'Business Identification Number (UID): [PLACEHOLDER — CHE-000.000.000]',
          'Commercial Register: [PLACEHOLDER — Handelsregisteramt des Kantons Zürich]',
          'VAT Number (if applicable): [PLACEHOLDER — CHE-000.000.000 MWST]',
        ],
      },
      {
        index: '05',
        heading: 'Disclaimer & Copyright (Exención de responsabilidad)',
        paragraphs: [
          '[PLACEHOLDER — Liability for Content: Stage Seven strives to keep all published material accurate and current, but assumes no warranty regarding completeness, accuracy, or reliability.]',
          '[PLACEHOLDER — External Links: References and links to third-party websites lie outside our responsibility; access and use of such websites occur at the user’s own risk.]',
          '[PLACEHOLDER — Copyright: All typography, photography, graphic works, and text on this website are the intellectual property of Stage Seven or specifically credited rights holders. Reproduction requires prior written consent.]',
        ],
      },
    ],
  },
  '/terms': {
    path: '/terms',
    kicker: 'LEGAL 04 — AGB / CONDITIONS GÉNÉRALES (CONDITIONAL)',
    title: 'Terms & Conditions',
    subtitle:
      'Optional placeholder framework for general terms of service (AGB). Keep and complete if offering direct online bookings or commercial sales; may be omitted if the site remains purely informational.',
    statusNote: 'PLACEHOLDER CONTENT · CONDITIONAL COMMERCIAL TERMS',
    sections: [
      {
        index: '01',
        heading: 'Scope & Informational Nature',
        paragraphs: [
          '[PLACEHOLDER — Define whether these general terms govern general website usage only, or also govern creative commissions and future Studio Rental bookings once enabled.]',
        ],
      },
      {
        index: '02',
        heading: 'Proposals, Commissions & Fees',
        paragraphs: [
          '[PLACEHOLDER — State that inquiries submitted through the contact form are non-binding until confirmed by a written studio proposal and signed agreement.]',
        ],
      },
      {
        index: '03',
        heading: 'Intellectual Property & Usage Rights',
        paragraphs: [
          '[PLACEHOLDER — Outline ownership of creative concepts, final deliverables, licensing scope, and portfolio showcase permissions.]',
        ],
      },
      {
        index: '04',
        heading: 'Liability, Governing Law & Jurisdiction',
        paragraphs: [
          '[PLACEHOLDER — Specify Swiss substantive law and exclusive place of jurisdiction at the registered seat of the company in Switzerland (e.g., Zurich), subject to mandatory statutory provisions.]',
        ],
      },
    ],
  },
};

interface LegalPageProps {
  route: '/privacy' | '/cookies' | '/legal' | '/terms';
  onNavigate: (path: RoutePath) => void;
  onOpenCookiePreferences: () => void;
}

export function LegalPage({
  route,
  onNavigate,
  onOpenCookiePreferences,
}: LegalPageProps) {
  const doc = LEGAL_DOCUMENTS[route];

  return (
    <div className="bg-white text-black">
      {/* HERO */}
      <section className="pt-36 md:pt-48 pb-14 md:pb-20 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373] mb-6">
            {doc.kicker}
          </p>
          <TextReveal
            as="h1"
            mode="words"
            immediate
            staggerMs={50}
            text={doc.title}
            className="font-editorial-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.95] tracking-[-0.05em] text-black"
          />

          <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <p className="md:col-span-7 text-[18px] md:text-[21px] leading-[1.5] text-[#525252]">
              {doc.subtitle}
            </p>
            <p className="md:col-span-5 md:text-right font-editorial-mono text-[12px] text-[#737373]">
              {doc.statusNote}
            </p>
          </div>
        </div>
      </section>

      {/* LEGAL DOCUMENT NAVIGATION TABS */}
      <section aria-label="Legal documents navigation" className="border-b border-hairline px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-10 py-4 sm:py-5">
          {LEGAL_TABS.map((tab) => {
            const isActive = tab.path === route;
            return (
              <a
                key={tab.path}
                href={`#${tab.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tab.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 font-editorial-mono text-[12px] sm:text-[14px] transition-editorial ${
                  isActive ? 'text-black' : 'text-[#737373] hover:text-black'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[1px] bg-black"
                  style={{
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'left center',
                    transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
              </a>
            );
          })}
        </div>
      </section>

      {/* STRUCTURED EDITORIAL SECTIONS */}
      <section className="py-16 md:py-24 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          {doc.showCookieControls ? (
            <div className="mb-14 pb-10 border-b border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <p className="font-editorial-mono text-[12px] text-[#737373]">
                  LIVE CONSENT CONTROLS
                </p>
                <p className="text-[16px] text-[#525252] leading-[1.6]">
                  Review or change your analytics and Meta Pixel consent choices at any time.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-6 py-4 text-[14px] sm:text-[15px] font-medium transition-editorial hover:bg-white hover:text-black"
              >
                <SlidersHorizontal className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Manage Cookie Preferences</span>
              </button>
            </div>
          ) : null}

          <div className="divide-y divide-black/10 border-t border-b border-hairline">
            {doc.sections.map((section) => (
              <div
                key={section.index}
                className="py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start"
              >
                <div className="md:col-span-4 space-y-2">
                  <p className="font-editorial-mono text-[12px] sm:text-[14px] text-[#737373]">
                    SECTION {section.index}
                  </p>
                  <h2 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.04em] leading-snug text-black">
                    {section.heading}
                  </h2>
                </div>

                <div className="md:col-span-8 space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[16px] leading-[1.7] text-[#525252]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.list ? (
                    <ul className="pt-2 space-y-3 border-t border-hairline">
                      {section.list.map((item, lIdx) => (
                        <li
                          key={lIdx}
                          className="text-[15px] leading-[1.6] text-black"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM NAVIGATION CTA */}
      <section className="py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="editorial-underline-link text-[16px] font-medium text-black w-fit"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>Return to Home</span>
          </a>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="editorial-underline-link font-editorial-mono text-[12px] sm:text-[14px] text-black w-fit"
          >
            <span>Privacy &amp; Legal Inquiries</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          </a>
        </div>
      </section>
    </div>
  );
}
