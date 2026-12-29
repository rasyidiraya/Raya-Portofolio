'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Project } from '@/data/projects';
import { DiagonalArrow } from './Controls';
import { ProjectCoverPlate } from './ProjectCoverPlate';
import { Reveal, WIPE_SPRING } from './motion';

interface NextProjectCardProps {
  nextProject: Project | null;
}

export function NextProjectCard({ nextProject }: NextProjectCardProps) {
  const [engaged, setEngaged] = useState(false);
  const shouldReduce = useReducedMotion();

  if (!nextProject) {
    return (
      <Link
        href="/work"
        className="ruri-project-link detail-next__all"
        onMouseEnter={() => setEngaged(true)}
        onMouseLeave={() => setEngaged(false)}
        onFocus={() => setEngaged(true)}
        onBlur={() => setEngaged(false)}
      >
        <div className="detail-next__text">
          <p className="section-label">RETURN TO ARCHIVE</p>
          <h2 className="heading-display detail-next__title">ALL PROJECTS</h2>
        </div>
        <span className="detail-next__arrow-tile" aria-hidden="true">
          <DiagonalArrow active={engaged} size={28} />
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/work/${nextProject.slug}`}
      className="ruri-project-link detail-next__link"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      <div className="detail-next__text">
        <p className="section-label">
          NEXT PROJECT · {nextProject.index} / {nextProject.category}
        </p>
        <Reveal preset="title">
          <h2 className="heading-display detail-next__title">
            {nextProject.title}
          </h2>
        </Reveal>
        <span className="detail-next__cta font-mono">
          <span>OPEN CASE STUDY</span>
          <span className="detail-next__arrow-inline" aria-hidden="true">
            <DiagonalArrow active={engaged} size={20} />
          </span>
        </span>
      </div>

      <Reveal preset="artwork" className="detail-next__cover-wrap">
        <div className="detail-next__cover">
          <motion.div
            className="detail-next__img"
            initial={false}
            animate={{
              scale: engaged && !shouldReduce ? 1.022 : 1,
            }}
            transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
          >
            {nextProject.coverImage ? (
              <img
                src={nextProject.coverImage}
                alt={`Preview proyek ${nextProject.title}`}
                className="project-shot-img"
              />
            ) : (
              <ProjectCoverPlate
                index={nextProject.index}
                title={nextProject.title}
                category={nextProject.category}
                year={nextProject.year}
                stack={nextProject.stack}
                statusLabel={nextProject.statusLabel}
                theme={nextProject.plateTheme}
                variant="project"
              />
            )}
          </motion.div>
          <span className="work-entry__register-rule" aria-hidden="true" />
        </div>
      </Reveal>
    </Link>
  );
}
