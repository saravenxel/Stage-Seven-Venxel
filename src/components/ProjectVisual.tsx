import { useState } from 'react';
import { ArtworkVariant, ProjectItem } from '../data/studioData';

interface ProjectVisualProps {
  project: ProjectItem;
  disableGrayscale?: boolean;
  className?: string;
}

function EditorialGraphicArtwork({
  variant,
  title,
  year,
}: {
  variant: ArtworkVariant;
  title: string;
  year: string;
}) {
  if (variant === 'swiss-grid') {
    return (
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full object-cover"
        role="img"
        aria-label={title}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="600" fill="#F2EFE9" />
        <g stroke="#0A0A0A" strokeOpacity="0.14" strokeWidth="1">
          <line x1="160" y1="0" x2="160" y2="600" />
          <line x1="320" y1="0" x2="320" y2="600" />
          <line x1="480" y1="0" x2="480" y2="600" />
          <line x1="640" y1="0" x2="640" y2="600" />
          <line x1="0" y1="150" x2="800" y2="150" />
          <line x1="0" y1="300" x2="800" y2="300" />
          <line x1="0" y1="450" x2="800" y2="450" />
        </g>
        <rect x="80" y="75" width="320" height="320" fill="#C83E2B" />
        <circle cx="540" cy="360" r="165" fill="#111111" />
        <rect x="320" y="300" width="160" height="225" fill="#1D4E89" fillOpacity="0.88" />
        <text
          x="104"
          y="215"
          fill="#F2EFE9"
          fontSize="120"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
          letterSpacing="-6"
        >
          Aa
        </text>
        <text
          x="80"
          y="530"
          fill="#111111"
          fontSize="18"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="3"
        >
          FORMA SPECIMEN — {year}
        </text>
      </svg>
    );
  }

  if (variant === 'kinetic-rings') {
    return (
      <svg
        viewBox="0 0 800 600"
        className="h-full w-full object-cover"
        role="img"
        aria-label={title}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="600" fill="#121316" />
        <g fill="none">
          <circle cx="400" cy="300" r="245" stroke="#E05A2B" strokeWidth="1.5" />
          <circle cx="400" cy="300" r="205" stroke="#F4F2EE" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="400" cy="300" r="165" stroke="#E05A2B" strokeWidth="28" strokeOpacity="0.9" />
          <circle cx="400" cy="300" r="112" stroke="#F4F2EE" strokeWidth="1.5" />
          <circle cx="400" cy="300" r="68" fill="#D48C2E" />
          <line x1="60" y1="300" x2="740" y2="300" stroke="#F4F2EE" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="400" y1="40" x2="400" y2="560" stroke="#F4F2EE" strokeOpacity="0.25" strokeWidth="1" />
        </g>
        <text
          x="64"
          y="88"
          fill="#F4F2EE"
          fontSize="16"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="3"
        >
          KINETIK BIENNALE / MILANO
        </text>
        <text
          x="64"
          y="540"
          fill="#E05A2B"
          fontSize="16"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="3"
        >
          MOTION ARCHITECTURE {year}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 600"
      className="h-full w-full object-cover"
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="800" height="600" fill="#E9ECEF" />
      <rect x="64" y="64" width="672" height="472" fill="#18222F" />
      <path d="M 160 536 L 160 280 A 140 140 0 0 1 440 280 L 440 536 Z" fill="#C97B4B" />
      <rect x="468" y="132" width="196" height="404" fill="#ECEAE4" />
      <line x1="468" y1="268" x2="664" y2="268" stroke="#18222F" strokeWidth="1.5" />
      <line x1="468" y1="402" x2="664" y2="402" stroke="#18222F" strokeWidth="1.5" />
      <text
        x="488"
        y="196"
        fill="#18222F"
        fontSize="44"
        fontWeight="700"
        fontFamily="Inter, sans-serif"
        letterSpacing="-2"
      >
        NORD
      </text>
      <text
        x="488"
        y="314"
        fill="#18222F"
        fontSize="14"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="2"
      >
        OSLO ARCHIVE
      </text>
      <text
        x="488"
        y="448"
        fill="#18222F"
        fontSize="14"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="2"
      >
        INDEX 14,000
      </text>
    </svg>
  );
}

export function ProjectVisual({
  project,
  disableGrayscale = false,
  className = '',
}: ProjectVisualProps) {
  const [imageError, setImageError] = useState(false);

  const mediaClass = disableGrayscale
    ? `h-full w-full object-cover ${className}`
    : `editorial-media-img h-full w-full object-cover ${className}`;

  if (project.image && !imageError) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImageError(true)}
        className={mediaClass}
      />
    );
  }

  return (
    <div className={mediaClass}>
      <EditorialGraphicArtwork
        variant={project.artworkVariant ?? 'swiss-grid'}
        title={project.title}
        year={project.year}
      />
    </div>
  );
}
