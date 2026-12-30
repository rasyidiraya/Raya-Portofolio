'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Project } from '@/data/projects';
import { DiagonalArrow, UnderlineLink } from './Controls';
import { ProjectCoverPlate } from './ProjectCoverPlate';
import { SplitReveal } from './SplitReveal';
import { EDITORIAL_EASE, Reveal } from './motion';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [engaged, setEngaged] = useState(false);
  const shouldReduce = useReducedMotion();
  const isPortrait = project.layout === 'portrait';

  return (
    <article
      className={`work-entry ${
        isPortrait ? 'work-entry--portrait' : 'work-entry--panoramic'
      }`}
    >
      <Reveal preset="visual" className="work-entry__media-wrap">
        <Link
          href={`/work/${project.slug}`}
          className={`ruri-project-link work-entry__media-link ${
            isPortrait
              ? 'work-entry__media-link--portrait'
              : 'work-entry__media-link--panoramic'
          }`}
          data-shutter={project.useShutter ? 'true' : 'false'}
          onMouseEnter={() => setEngaged(true)}
          onMouseLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={() => setEngaged(false)}
          aria-label={`Buka studi kasus ${project.title}`}
        >
          <motion.div
            className="work-entry__img"
            initial={shouldReduce ? false : { clipPath: 'inset(8% 0% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, amount: 'some' }}
            transition={
              shouldReduce
                ? { duration: 0 }
                : { duration: 0.62, ease: EDITORIAL_EASE }
            }
          >
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={`Preview proyek ${project.title}`}
                loading={Number(project.index) <= 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="project-shot-img"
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
                variant={isPortrait ? 'portrait' : 'project'}
              />
            )}
          </motion.div>

          {project.useShutter && (
            <span className="work-entry__shutter" aria-hidden="true" />
          )}

          <span className="work-entry__register-rule" aria-hidden="true" />

          <motion.span
            className="work-entry__arrow-badge"
            aria-hidden="true"
            initial={false}
            animate={{
              backgroundColor: engaged ? '#E63A3F' : '#001E25',
              color: engaged ? '#001E25' : '#F5F0E9',
            }}
            transition={shouldReduce ? { duration: 0 } : { duration: 0.22 }}
          >
            <DiagonalArrow active={engaged} size={20} />
          </motion.span>
        </Link>
      </Reveal>

      <div className="work-entry__info">
        <div className="work-entry__meta font-mono">
          <span className="work-entry__index">{project.index}</span>
          <span className="work-entry__meta-divider" aria-hidden="true">
            /
          </span>
          <span>{project.category}</span>
          <span className="work-entry__meta-divider" aria-hidden="true">
            /
          </span>
          <span>{project.year}</span>
        </div>

        <h2 className="work-entry__title">
          <Link
            href={`/work/${project.slug}`}
            className="work-entry__title-link"
            onMouseEnter={() => setEngaged(true)}
            onMouseLeave={() => setEngaged(false)}
            onFocus={() => setEngaged(true)}
            onBlur={() => setEngaged(false)}
          >
            <SplitReveal as="span" stagger={0.055}>
              {project.title}
            </SplitReveal>
          </Link>
        </h2>

        <Reveal preset="copy">
          <p className="body-copy work-entry__summary">{project.summary}</p>
        </Reveal>

        <div className="work-entry__action">
          <UnderlineLink href={`/work/${project.slug}`} label="VIEW PROJECT" />
        </div>
      </div>
    </article>
  );
}
