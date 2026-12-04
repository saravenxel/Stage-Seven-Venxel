import { useEffect, useRef, useState } from 'react';

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  mode?: 'chars' | 'words';
  className?: string;
  immediate?: boolean;
  delayMs?: number;
  staggerMs?: number;
}

export function TextReveal({
  text,
  as = 'h2',
  mode = 'words',
  className = '',
  immediate = false,
  delayMs = 0,
  staggerMs = 45,
}: TextRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    if (immediate) {
      const frame = window.requestAnimationFrame(() => {
        setRevealed(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const Tag = as;

  if (mode === 'chars') {
    const words = text.split(' ');
    let charIndex = 0;

    return (
      <Tag ref={ref as never} className={className} aria-label={text}>
        {words.map((word, wordIdx) => (
          <span key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((char) => {
                const currentIdx = charIndex++;
                return (
                  <span
                    key={currentIdx}
                    className="inline-block overflow-hidden align-top pt-[0.18em] -mt-[0.18em] pb-[0.24em] -mb-[0.24em] px-[0.06em] -mx-[0.06em]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block will-change-transform"
                      style={{
                        transform: revealed ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 125%, 0)',
                        transition: `transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs + currentIdx * staggerMs}ms`,
                      }}
                    >
                      {char}
                    </span>
                  </span>
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? <span aria-hidden="true"> </span> : null}
          </span>
        ))}
      </Tag>
    );
  }

  const words = text.split(' ');
  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-top pt-[0.18em] -mt-[0.18em] pb-[0.24em] -mb-[0.24em] px-[0.05em] -mx-[0.05em]">
            <span
              aria-hidden="true"
              className="inline-block will-change-transform"
              style={{
                transform: revealed ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 125%, 0)',
                transition: `transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs + index * staggerMs}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? <span aria-hidden="true"> </span> : null}
        </span>
      ))}
    </Tag>
  );
}
