import React from 'react';
import type { Metadata } from 'next';
import { ADDITIONAL_PROJECTS, PROJECTS, SITE } from '@/data/projects';
import { ArrowUpRight } from '@/components/Icons';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/motion';

export const metadata: Metadata = {
  title: `Selected Work — ${SITE.fullName}`,
  description:
    'Kumpulan proyek Laravel, website demo UMKM, CodeIgniter 4, dan aplikasi mobile React Native (Expo) oleh Rasyidi Raya.',
};

export default function WorkPage() {
  return (
    <div className="work-page">
      {/* 01: Introduction / Catalog Title */}
      <section className="work-intro">
        <div className="container">
          <p className="section-label">[ 01 ] / INTRODUCTION</p>
          <div className="section-rule work-intro__rule" aria-hidden="true" />
          <div className="work-intro__body">
            <Reveal preset="workTitle" immediate>
              <h1 className="work-intro__title">
                THE WORK
                <br />
                ARCHIVE<span className="ruri-footer__accent">.</span>
              </h1>
            </Reveal>
            <Reveal preset="copy" immediate>
              <p className="body-copy body-copy--muted work-intro__desc">
                Proyek utama Laravel MVC dan website demo UMKM dari pengalaman
                PKL di HCI Lab UNPAD serta part-time di NaxtIT.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02: Main Projects (5) */}
      <section className="work-catalog">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">[ 02 ] / SELECTED PROJECTS (01—05)</p>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="work-list">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 03: Additional Projects */}
      <section id="archive" className="home-section work-archive-anchor">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">[ 03 ] / ARCHIVE NOTES</p>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="archive-list">
            {ADDITIONAL_PROJECTS.map((item) => (
              <div key={item.index} className="archive-row archive-row--with-thumb">
                <span className="archive-row__index font-mono">{item.index}</span>
                {item.image && (
                  <div className="archive-row__thumb">
                    <img
                      src={item.image}
                      alt={`Preview ${item.title}`}
                      className="archive-row__thumb-img"
                    />
                  </div>
                )}
                <div className="archive-row__main">
                  <h3 className="heading-item">{item.title}</h3>
                  <p className="section-label">{item.category}</p>
                </div>
                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-repo-link font-mono"
                  >
                    <span>OPEN DEMO</span>
                    <ArrowUpRight size={14} strokeWidth={2.2} />
                  </a>
                ) : (
                  <span className="archive-row__status font-mono">
                    {item.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
