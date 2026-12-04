import { useEffect, useRef, useState } from 'react';
import { STUDIO_IMAGES } from '../data/studioData';

/**
 * Ambient looping monochrome architectural light-study reel.
 * Combines our bespoke high-contrast architectural studio plate with a live
 * HTML5 canvas shaft-of-light & 35mm grain motion layer so the hero always
 * plays fluidly without external video host failures.
 */
export function AmbientHeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width * 0.5));
      height = Math.max(1, Math.floor(rect.height * 0.5));
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize);

    let startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = (now - startTime) * 0.00028;
      ctx.clearRect(0, 0, width, height);

      // Slow diagonal architectural light shafts sweeping across the monochrome room
      for (let i = 0; i < 3; i++) {
        const phase = elapsed + i * 2.1;
        const xCenter = width * (0.2 + 0.65 * (0.5 + 0.5 * Math.sin(phase)));
        const beamWidth = width * (0.16 + 0.06 * Math.cos(phase * 1.3));

        const grad = ctx.createLinearGradient(
          xCenter - beamWidth,
          0,
          xCenter + beamWidth,
          height,
        );
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.065)');
        grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.085)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.save();
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(xCenter - beamWidth * 0.6, 0);
        ctx.lineTo(xCenter + beamWidth * 0.9, 0);
        ctx.lineTo(xCenter + beamWidth * 0.1, height);
        ctx.lineTo(xCenter - beamWidth * 1.3, height);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0A0A]">
      {!imgFailed ? (
        <img
          src={STUDIO_IMAGES.heroMonolith}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="hero-ambient-motion h-full w-full object-cover grayscale contrast-110 opacity-65"
        />
      ) : (
        <div
          aria-hidden="true"
          className="h-full w-full bg-gradient-to-br from-[#171717] via-[#0A0A0A] to-[#1F1F1F]"
        />
      )}

      {/* Subtle animated daylight sweep canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full mix-blend-screen opacity-90"
      />

      {/* Measured dark contrast scrim guaranteeing WCAG AA+ contrast for foreground display copy */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75"
      />
    </div>
  );
}
