import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ARCHIVE_PROJECTS, FEATURED_PROJECTS, SITE } from '@/data/projects';
import { AnimatedRule } from '@/components/AnimatedRule';
import { ProjectCard } from '@/components/ProjectCard';
import { UnderlineLink } from '@/components/Controls';
import { SplitReveal } from '@/components/SplitReveal';
import { Reveal } from '@/components/motion';

export const metadata: Metadata = {
  title: `Selected Work — ${SITE.fullName}`,
  description:
    'Kumpulan proyek Laravel, website demo UMKM, CodeIgniter 4, dan aplikasi mobile React Native (Expo) oleh Rasyidi Raya.',
};

export default function WorkPage() {
  return (
    <div className="work-page">
      {/* Introduction / Catalog Title */}
      <section className="work-intro">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">INTRODUCTION</p>
            <AnimatedRule />
          </div>
          <div className="work-intro__body">
            <SplitReveal
              as="h1"
              className="work-intro__title"
              immediate
              accentDot
              stagger={0.07}
            >
              THE WORK ARCHIVE.
            </SplitReveal>
            <Reveal preset="copy" immediate>
              <p className="body-copy body-copy--muted work-intro__desc">
                Proyek utama Laravel MVC dan website demo UMKM dari pengalaman
                PKL di HCI Lab UNPAD serta part-time di NaxtIT.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Selected Projects (01-05) */}
      <section className="work-catalog">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">SELECTED PROJECTS</p>
            <AnimatedRule />
          </div>

          <div className="work-list">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Archive Notes (06-09) — every row opens its full detail page */}
      <section id="archive" className="home-section work-archive-anchor">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">ARCHIVE NOTES</p>
            <AnimatedRule />
          </div>

          <div className="archive-list">
            {ARCHIVE_PROJECTS.map((item) => (
              <div
                key={item.slug}
                className={`archive-row${item.coverImage ? ' archive-row--with-thumb' : ''}`}
              >
                <span className="archive-row__index font-mono">{item.index}</span>
                {item.coverImage && (
                  <Link
                    href={`/work/${item.slug}`}
                    className="archive-row__thumb"
                    aria-label={`Lihat proyek ${item.title}`}
                  >
                    <img
                      src={item.coverImage}
                      alt={`Preview ${item.title}`}
                      loading="lazy"
                      decoding="async"
                      className="archive-row__thumb-img"
                    />
                  </Link>
                )}
                <div className="archive-row__main">
                  <h3 className="heading-item">
                    <Link href={`/work/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="section-label">
                    {item.category} · {item.year}
                  </p>
                </div>
                <UnderlineLink
                  href={`/work/${item.slug}`}
                  label="VIEW PROJECT"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
