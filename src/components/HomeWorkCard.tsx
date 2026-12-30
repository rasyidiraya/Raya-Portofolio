'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Project } from '@/data/projects';
import { UnderlineLink } from './Controls';
import { ProjectCoverPlate } from './ProjectCoverPlate';
import { CursorLabel } from './CursorLabel';
import { Reveal, WIPE_SPRING } from './motion';

interface HomeWorkCardProps {
  project: Project;
  variant: 'featured' | 'more';
  reverse?: boolean;
}

export function HomeWorkCard({
  project,
  variant,
  reverse = false,
}: HomeWorkCardProps) {
  const [engaged, setEngaged] = useState(false);
  const shouldReduce = useReducedMotion();

  if (variant === 'more') {
    return (
      <article className="home-more-card">
        <Reveal preset="visual">
          <CursorLabel label="VIEW">
            <Link
              href={`/work/${project.slug}`}
              className="ruri-project-link home-more-card__media"
              onMouseEnter={() => setEngaged(true)}
              onMouseLeave={() => setEngaged(false)}
              onFocus={() => setEngaged(true)}
              onBlur={() => setEngaged(false)}
              aria-label={`Buka studi kasus ${project.title}`}
            >
              <motion.div
                className="home-more-card__media-inner"
                initial={false}
                animate={{
                  scale: engaged && !shouldReduce ? 1.022 : 1,
                }}
                transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
              >
                {project.coverImage ? (
                  <img
                    src={project.coverImage}
                    alt={`Preview proyek ${project.title}`}
                    loading="lazy"
                    decoding="async"
                    className="home-more-card__img project-shot-img"
                  />
                ) : (
                  <ProjectCoverPlate
                    index={project.index}
                    title={project.title}
                    category={project.category}
                    year={project.year}
                    stack={project.stack}
                    statusLabel={project.statusLabel}
                    theme={project.plateTheme}
                    variant="project"
                  />
                )}
              </motion.div>
              <span className="work-entry__register-rule" aria-hidden="true" />
            </Link>
          </CursorLabel>
        </Reveal>

        <div className="home-more-card__meta">
          <span className="home-more-card__index font-mono">{project.index}</span>
          <div className="home-more-card__details">
            <Reveal preset="title">
              <h3 className="heading-item">
                <Link href={`/work/${project.slug}`}>{project.title}</Link>
              </h3>
            </Reveal>
            <p className="section-label">
              {project.category} · {project.year}
            </p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`home-selected-card ${
        reverse ? 'home-selected-card--reverse' : ''
      }`}
    >
      <div className="home-selected-card__info">
        <div className="home-selected-card__meta font-mono">
          <span className="home-selected-card__index">{project.index}</span>
          <span aria-hidden="true">/</span>
          <span>{project.category}</span>
          <span aria-hidden="true">/</span>
          <span>{project.year}</span>
        </div>

        <Reveal preset="title">
          <h3 className="home-selected-card__title">
            <Link
              href={`/work/${project.slug}`}
              onMouseEnter={() => setEngaged(true)}
              onMouseLeave={() => setEngaged(false)}
              onFocus={() => setEngaged(true)}
              onBlur={() => setEngaged(false)}
            >
              {project.title}
            </Link>
          </h3>
        </Reveal>

        <Reveal preset="copy">
          <p className="body-copy body-copy--muted home-selected-card__summary">
            {project.summary}
          </p>
        </Reveal>

        <div className="home-selected-card__action">
          <UnderlineLink href={`/work/${project.slug}`} label="VIEW PROJECT" />
        </div>
      </div>

      <Reveal preset="visual" className="home-selected-card__media-wrap">
        <CursorLabel label="VIEW">
          <Link
            href={`/work/${project.slug}`}
            className="ruri-project-link home-selected-card__media"
            onMouseEnter={() => setEngaged(true)}
            onMouseLeave={() => setEngaged(false)}
            onFocus={() => setEngaged(true)}
            onBlur={() => setEngaged(false)}
            aria-label={`Buka studi kasus ${project.title}`}
          >
            <motion.div
              className="home-selected-card__media-inner"
              initial={false}
              animate={{
                scale: engaged && !shouldReduce ? 1.022 : 1,
              }}
              transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
            >
              {project.coverImage ? (
                <img
                  src={project.coverImage}
                  alt={`Preview proyek ${project.title}`}
                  loading="lazy"
                  decoding="async"
                  className="home-selected-card__img project-shot-img"
                />
              ) : (
                <ProjectCoverPlate
                  index={project.index}
                  title={project.title}
                  category={project.category}
                  year={project.year}
                  stack={project.stack}
                  statusLabel={project.statusLabel}
                  theme={project.plateTheme}
                  variant="project"
                />
              )}
            </motion.div>
            <span className="work-entry__register-rule" aria-hidden="true" />
          </Link>
        </CursorLabel>
      </Reveal>
    </article>
  );
}
