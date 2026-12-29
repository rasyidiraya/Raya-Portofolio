import React from 'react';

interface ProjectCoverPlateProps {
  index: string;
  title?: string;
  category: string;
  year: string;
  stack?: string[];
  statusLabel?: string;
  theme: 'ink' | 'paper' | 'red';
  variant?: 'project' | 'portrait' | 'capability' | 'gallery';
  label?: string;
  caption?: string;
  className?: string;
}

/**
 * Editorial typographic plate aligned with the Ink / Paper / Signal Red system.
 * Supports distinct layouts for landscape projects, portrait cards, About capability
 * indices (no duplicate title), and unique Detail gallery slides.
 */
export function ProjectCoverPlate({
  index,
  title,
  category,
  year,
  stack = [],
  statusLabel,
  theme,
  variant = 'project',
  label,
  caption,
  className = '',
}: ProjectCoverPlateProps) {
  return (
    <div
      className={`cover-plate cover-plate--${theme} cover-plate--${variant} ${className}`}
      role="img"
      aria-label={`${title ?? category} — ${category} (${year})`}
    >
      <div className="cover-plate__grid" aria-hidden="true" />
      <span className="cover-plate__watermark font-display" aria-hidden="true">
        {index}
      </span>

      <span className="reg-corner reg-corner--tl cover-plate__corner" aria-hidden="true" />
      <span className="reg-corner reg-corner--tr cover-plate__corner" aria-hidden="true" />
      <span className="reg-corner reg-corner--bl cover-plate__corner" aria-hidden="true" />
      <span className="reg-corner reg-corner--br cover-plate__corner" aria-hidden="true" />

      <div className="cover-plate__top font-mono">
        <span>{label ?? `${index} / ${category}`}</span>
        <span>{year}</span>
      </div>

      <div className="cover-plate__center">
        {variant === 'capability' ? (
          <div className="cover-plate__cap-index font-display">{index}</div>
        ) : (
          <span className="cover-plate__title">{title}</span>
        )}
        {caption && <p className="cover-plate__caption">{caption}</p>}
      </div>

      <div className="cover-plate__bottom font-mono">
        <span className="cover-plate__stack">
          {stack.length > 0 ? stack.join(' · ') : category}
        </span>
        {statusLabel && (
          <span className="cover-plate__status">{statusLabel}</span>
        )}
      </div>
    </div>
  );
}
