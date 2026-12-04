import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { TextReveal } from '../components/TextReveal';
import { RoutePath, SOCIAL_LINKS } from '../data/studioData';

interface ContactPageProps {
  initialTopic?: string;
  onNavigate: (path: RoutePath) => void;
}

const PROJECT_TYPES = ['BRANDING', 'DIGITAL', 'EDITORIAL', 'MOTION', 'STUDIO RENTAL'] as const;
const BUDGET_RANGES = ['$25K – $50K', '$50K – $100K', '$100K – $200K', '$200K+'] as const;
const STUDIO_EMAIL = 'studio@stageseven.com';

export function ContactPage({ initialTopic, onNavigate }: ContactPageProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedType, setSelectedType] = useState<string>(
    initialTopic && PROJECT_TYPES.includes(initialTopic as (typeof PROJECT_TYPES)[number])
      ? initialTopic
      : 'BRANDING',
  );
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (
      initialTopic &&
      PROJECT_TYPES.includes(initialTopic as (typeof PROJECT_TYPES)[number])
    ) {
      setSelectedType(initialTopic);
    }
  }, [initialTopic]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
      } else {
        const temp = document.createElement('textarea');
        temp.value = STUDIO_EMAIL;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError('Please complete your name, a valid email address, and project brief.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setMarketingOptIn(false);
    setSubmitted(false);
  };

  return (
    <div className="bg-white text-black">
      {/* 1. CONTACT HERO */}
      <section className="pt-36 md:pt-48 pb-16 md:pb-24 px-6 md:px-12 border-b border-hairline">
        <div className="max-w-[1440px] mx-auto">
          <p className="font-editorial-mono text-[#737373] mb-6">CONTACT — INQUIRIES</p>
          <TextReveal
            as="h1"
            mode="chars"
            immediate
            staggerMs={45}
            text="Let's Talk"
            className="font-editorial-display text-[clamp(3.5rem,10.5vw,9.5rem)] leading-[0.9] tracking-[-0.05em] text-black"
          />
        </div>
      </section>

      {/* 2. SPLIT EDITORIAL LAYOUT */}
      <section className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          {/* LEFT COLUMN: Direct Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="pb-8 border-b border-hairline space-y-4">
              <p className="font-editorial-mono text-[#737373]">AVAILABILITY</p>
              <p className="font-editorial-mono text-black font-medium">
                ACCEPTING Q1/Q2 PROJECTS
              </p>
              <p className="text-[16px] text-[#525252] leading-[1.6] max-w-md">
                For new commissions, editorial collaborations, speaking invitations, or press
                inquiries, reach out directly or submit your brief.
              </p>
            </div>

            <div className="pb-8 border-b border-hairline space-y-5">
              <p className="font-editorial-mono text-[#737373]">DIRECT EMAIL</p>
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="block text-[24px] md:text-[28px] font-bold tracking-[-0.04em] text-black hover:opacity-65 transition-editorial break-all"
              >
                {STUDIO_EMAIL}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black px-4 sm:px-5 py-3 font-editorial-mono text-[12px] sm:text-[14px] text-black transition-editorial hover:bg-black hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            <div className="pb-8 border-b border-hairline grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="font-editorial-mono text-[#737373]">NEW YORK</p>
                <p className="text-[15px] text-black leading-[1.6]">
                  468 Broome St, Floor 4
                  <br />
                  SoHo, NY 10013
                </p>
                <p className="text-[15px] text-[#525252] tabular-nums">+1 (212) 555-0194</p>
              </div>
              <div className="space-y-2">
                <p className="font-editorial-mono text-[#737373]">ZURICH</p>
                <p className="text-[15px] text-black leading-[1.6]">
                  Talstrasse 82
                  <br />
                  8001 Zurich, Switzerland
                </p>
                <p className="text-[15px] text-[#525252] tabular-nums">+41 44 555 01 48</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-editorial-mono text-[#737373]">SOCIALS</p>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-underline-link text-[16px] text-black whitespace-nowrap shrink-0"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Minimalist Inquiry Form */}
          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-hairline">
            {submitted ? (
              <div className="py-12 space-y-8 border-t border-b border-hairline">
                <p className="font-editorial-mono text-[#737373]">INQUIRY RECEIVED</p>
                <h2 className="font-editorial-display text-[clamp(2.25rem,4.5vw,3.75rem)] text-black">
                  Thank you, {name.trim()}.
                </h2>
                <p className="text-[17px] text-[#525252] leading-[1.6] max-w-lg">
                  Your {selectedType.toLowerCase()} inquiry ({selectedBudget}) has been logged with
                  our senior partners. We review every brief personally and reply within two
                  business days.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center gap-3 border border-black px-7 py-4 text-[15px] font-medium text-black whitespace-nowrap transition-editorial hover:bg-black hover:text-white"
                >
                  <span>Submit Another Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-editorial-mono text-[#737373] mb-3"
                    >
                      01 · NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Clara Lindqvist"
                      className="w-full bg-transparent border-0 border-b border-hairline py-3.5 text-[18px] text-black placeholder:text-[#737373]/50 focus:border-black focus:outline-none transition-editorial"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-editorial-mono text-[#737373] mb-3"
                    >
                      02 · EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@company.com"
                      className="w-full bg-transparent border-0 border-b border-hairline py-3.5 text-[18px] text-black placeholder:text-[#737373]/50 focus:border-black focus:outline-none transition-editorial"
                    />
                  </div>
                </div>

                {/* Project Type Selector */}
                <div>
                  <span className="block font-editorial-mono text-[#737373] mb-4">
                    03 · PROJECT TYPE
                  </span>
                  <div className="flex flex-wrap gap-2.5 sm:gap-3">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          aria-pressed={active}
                          className={`border px-3.5 sm:px-5 py-2.5 font-editorial-mono text-[12px] sm:text-[13px] transition-editorial ${
                            active
                              ? 'border-black bg-black text-white'
                              : 'border-hairline bg-white text-[#525252] hover:border-black hover:text-black'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Range Selector */}
                <div>
                  <span className="block font-editorial-mono text-[#737373] mb-4">
                    04 · ESTIMATED BUDGET
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3">
                    {BUDGET_RANGES.map((range) => {
                      const active = selectedBudget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setSelectedBudget(range)}
                          aria-pressed={active}
                          className={`border px-3 py-3 font-editorial-mono text-[12px] sm:text-[13px] text-center transition-editorial ${
                            active
                              ? 'border-black bg-black text-white'
                              : 'border-hairline bg-white text-[#525252] hover:border-black hover:text-black'
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-editorial-mono text-[#737373] mb-3"
                  >
                    05 · PROJECT BRIEF *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your scope, timeline, and ambitions..."
                    className="w-full resize-none bg-transparent border-0 border-b border-hairline py-3.5 text-[18px] text-black placeholder:text-[#737373]/50 focus:border-black focus:outline-none transition-editorial"
                  />
                </div>

                {/* Optional explicit consent checkbox (unchecked by default for newsletter / Meta Custom Audiences) + Privacy notice */}
                <div className="space-y-5 pt-2 border-t border-hairline">
                  <label className="flex items-start gap-3.5 text-[14px] leading-[1.55] text-[#525252] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={marketingOptIn}
                      onChange={(e) => setMarketingOptIn(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-black border border-black rounded-none"
                    />
                    <span>
                      Optional: I consent to receive studio dispatches, event invitations, and
                      tailored updates (including Meta Custom Audiences). You may withdraw consent
                      at any time.
                    </span>
                  </label>

                  <p className="text-[13px] leading-[1.6] text-[#737373]">
                    By submitting this inquiry, your details are processed solely to respond to your
                    request in accordance with our{' '}
                    <a
                      href="#/privacy"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/privacy');
                      }}
                      className="text-black underline underline-offset-4 hover:opacity-65 transition-editorial"
                    >
                      Privacy Policy
                    </a>{' '}
                    (Swiss nLPD).
                  </p>
                </div>

                {error ? (
                  <p role="alert" className="text-[14px] text-black border-b border-black pb-2">
                    {error}
                  </p>
                ) : null}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-black bg-black text-white px-7 sm:px-9 py-4 text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] transition-editorial hover:bg-white hover:text-black"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
