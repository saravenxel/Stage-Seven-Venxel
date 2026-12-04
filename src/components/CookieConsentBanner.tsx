import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RoutePath } from '../data/studioData';

export interface CookieConsentState {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  decided: boolean;
  updatedAt: string | null;
}

const STORAGE_KEY = 'stage_seven_cookie_consent_v1';

const DEFAULT_CONSENT: CookieConsentState = {
  essential: true,
  analytics: false,
  marketing: false,
  decided: false,
  updatedAt: null,
};

declare global {
  interface Window {
    __STAGE_SEVEN_CONSENT__?: CookieConsentState;
  }
}

export function loadStoredConsent(): CookieConsentState {
  if (typeof window === 'undefined') return DEFAULT_CONSENT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONSENT;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      decided: Boolean(parsed.decided),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
    };
  } catch {
    return DEFAULT_CONSENT;
  }
}

function persistConsent(state: CookieConsentState) {
  if (typeof window === 'undefined') return;
  window.__STAGE_SEVEN_CONSENT__ = state;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode restrictions
  }
  window.dispatchEvent(new CustomEvent('stage-seven-consent-change', { detail: state }));
}

interface CookieConsentBannerProps {
  preferencesOpen: boolean;
  onOpenPreferences: () => void;
  onClosePreferences: () => void;
  onNavigate: (path: RoutePath) => void;
}

export function CookieConsentBanner({
  preferencesOpen,
  onOpenPreferences,
  onClosePreferences,
  onNavigate,
}: CookieConsentBannerProps) {
  const [consent, setConsent] = useState<CookieConsentState>(() => loadStoredConsent());
  const [draftAnalytics, setDraftAnalytics] = useState<boolean>(consent.analytics);
  const [draftMarketing, setDraftMarketing] = useState<boolean>(consent.marketing);

  useEffect(() => {
    window.__STAGE_SEVEN_CONSENT__ = consent;
  }, [consent]);

  useEffect(() => {
    if (preferencesOpen) {
      setDraftAnalytics(consent.analytics);
      setDraftMarketing(consent.marketing);
    }
  }, [preferencesOpen, consent.analytics, consent.marketing]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClosePreferences();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [preferencesOpen, onClosePreferences]);

  const applyDecision = (analytics: boolean, marketing: boolean) => {
    const nextState: CookieConsentState = {
      essential: true,
      analytics,
      marketing,
      decided: true,
      updatedAt: new Date().toISOString(),
    };
    setConsent(nextState);
    persistConsent(nextState);
    onClosePreferences();
  };

  return (
    <>
      {/* Initial Opt-In Consent Bar (blocks analytics & Meta Pixel until explicit opt-in) */}
      {!consent.decided && !preferencesOpen ? (
        <aside
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-[8800] bg-[#0A0A0A] text-white border-t border-white/15 px-6 py-5 md:px-12 md:py-6"
        >
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="max-w-2xl space-y-1.5">
              <p className="font-editorial-mono text-[11px] sm:text-[12px] text-[#A3A3A3]">
                PRIVACY &amp; COOKIES — OPT-IN CONSENT
              </p>
              <p className="text-[14px] sm:text-[15px] leading-[1.5] text-white/80">
                We keep analytics and marketing scripts (including Meta Pixel) blocked by default
                until you consent. Review our{' '}
                <a
                  href="#/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy');
                  }}
                  className="underline underline-offset-4 text-white hover:opacity-75 transition-editorial"
                >
                  Privacy Policy
                </a>{' '}
                and{' '}
                <a
                  href="#/cookies"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/cookies');
                  }}
                  className="underline underline-offset-4 text-white hover:opacity-75 transition-editorial"
                >
                  Cookie Policy
                </a>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => applyDecision(false, false)}
                className="border border-white/40 bg-transparent text-white px-5 py-3 text-[13px] sm:text-[14px] font-medium text-center transition-editorial hover:bg-white hover:text-black hover:border-white"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={() => applyDecision(true, true)}
                className="border border-white bg-white text-black px-5 py-3 text-[13px] sm:text-[14px] font-medium text-center transition-editorial hover:bg-transparent hover:text-white"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={onOpenPreferences}
                className="px-3 py-2 font-editorial-mono text-[12px] text-white/75 underline underline-offset-4 hover:text-white transition-editorial text-center"
              >
                Customize
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {/* Detailed Cookie Preferences Modal (CMP) */}
      {preferencesOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Preferences"
          className="fixed inset-0 z-[9300] flex items-center justify-center bg-black/75 p-4 md:p-8"
          onClick={onClosePreferences}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-black border border-hairline"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 md:px-8 py-5 border-b border-hairline">
              <div>
                <p className="font-editorial-mono text-[12px] text-[#737373]">
                  CONSENT MANAGEMENT
                </p>
                <h2 className="mt-1 text-[24px] sm:text-[28px] font-bold tracking-[-0.04em] leading-tight text-black">
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={onClosePreferences}
                aria-label="Close cookie preferences"
                className="flex h-10 w-10 items-center justify-center border border-hairline text-black transition-editorial hover:bg-black hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="px-6 md:px-8 py-6 space-y-6">
              <p className="text-[15px] leading-[1.6] text-[#525252]">
                Under the Swiss Federal Act on Data Protection (nLPD) and third-party advertising
                standards, non-essential measurement and marketing scripts stay blocked unless you
                explicitly enable them below.
              </p>

              <div className="border-t border-hairline">
                {/* 01. Essential */}
                <div className="py-5 border-b border-hairline flex items-start justify-between gap-6">
                  <div className="space-y-1">
                    <p className="font-editorial-mono text-[12px] text-[#737373]">
                      01 · STRICTLY NECESSARY
                    </p>
                    <h3 className="text-[18px] font-bold tracking-[-0.03em] text-black">
                      Essential Technical Cookies
                    </h3>
                    <p className="text-[14px] text-[#525252] leading-[1.55]">
                      Required for core site navigation, form security, and remembering your consent
                      preferences. Cannot be disabled.
                    </p>
                  </div>
                  <span className="font-editorial-mono text-[12px] text-black shrink-0 pt-1">
                    ALWAYS ON
                  </span>
                </div>

                {/* 02. Analytics */}
                <div className="py-5 border-b border-hairline flex items-start justify-between gap-6">
                  <div className="space-y-1">
                    <p className="font-editorial-mono text-[12px] text-[#737373]">
                      02 · THIRD-PARTY ANALYTICS (TPA)
                    </p>
                    <h3 className="text-[18px] font-bold tracking-[-0.03em] text-black">
                      Measurement &amp; Analytics
                    </h3>
                    <p className="text-[14px] text-[#525252] leading-[1.55]">
                      Placeholder description: allows aggregated traffic and performance metrics.
                      Remains blocked until explicitly enabled.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftAnalytics}
                    aria-label="Toggle Measurement and Analytics cookies"
                    onClick={() => setDraftAnalytics((prev) => !prev)}
                    className={`shrink-0 mt-1 border px-4 py-2 font-editorial-mono text-[12px] transition-editorial ${
                      draftAnalytics
                        ? 'border-black bg-black text-white'
                        : 'border-hairline bg-white text-[#525252] hover:border-black hover:text-black'
                    }`}
                  >
                    {draftAnalytics ? 'ACTIVE' : 'BLOCKED'}
                  </button>
                </div>

                {/* 03. Marketing / Meta Pixel */}
                <div className="py-5 border-b border-hairline flex items-start justify-between gap-6">
                  <div className="space-y-1">
                    <p className="font-editorial-mono text-[12px] text-[#737373]">
                      03 · ADVERTISING &amp; CONVERSIONS
                    </p>
                    <h3 className="text-[18px] font-bold tracking-[-0.03em] text-black">
                      Marketing &amp; Meta Pixel / Conversions API
                    </h3>
                    <p className="text-[14px] text-[#525252] leading-[1.55]">
                      Placeholder description: enables Meta Pixel event tracking and campaign
                      attribution, including international data transfers to the U.S. Blocked by
                      default until opt-in.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draftMarketing}
                    aria-label="Toggle Marketing and Meta Pixel cookies"
                    onClick={() => setDraftMarketing((prev) => !prev)}
                    className={`shrink-0 mt-1 border px-4 py-2 font-editorial-mono text-[12px] transition-editorial ${
                      draftMarketing
                        ? 'border-black bg-black text-white'
                        : 'border-hairline bg-white text-[#525252] hover:border-black hover:text-black'
                    }`}
                  >
                    {draftMarketing ? 'ACTIVE' : 'BLOCKED'}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#525252]">
                <a
                  href="#/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onClosePreferences();
                    onNavigate('/privacy');
                  }}
                  className="underline underline-offset-4 hover:text-black transition-editorial"
                >
                  Read Privacy Policy
                </a>
                <a
                  href="#/cookies"
                  onClick={(e) => {
                    e.preventDefault();
                    onClosePreferences();
                    onNavigate('/cookies');
                  }}
                  className="underline underline-offset-4 hover:text-black transition-editorial"
                >
                  Read Cookie Policy
                </a>
                <a
                  href="#/legal"
                  onClick={(e) => {
                    e.preventDefault();
                    onClosePreferences();
                    onNavigate('/legal');
                  }}
                  className="underline underline-offset-4 hover:text-black transition-editorial"
                >
                  Impressum
                </a>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => applyDecision(false, false)}
                  className="border border-black bg-white text-black px-5 py-3.5 text-[14px] font-medium text-center transition-editorial hover:bg-black hover:text-white"
                >
                  Reject All
                </button>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => applyDecision(draftAnalytics, draftMarketing)}
                    className="border border-hairline bg-white text-black px-5 py-3.5 text-[14px] font-medium text-center transition-editorial hover:border-black"
                  >
                    Save Preferences
                  </button>
                  <button
                    type="button"
                    onClick={() => applyDecision(true, true)}
                    className="border border-black bg-black text-white px-5 py-3.5 text-[14px] font-medium text-center transition-editorial hover:bg-white hover:text-black"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
