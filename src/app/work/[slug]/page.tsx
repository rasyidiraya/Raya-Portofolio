import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, PROJECTS, SITE } from '@/data/projects';
import { ArrowLeft, ArrowUpRight } from '@/components/Icons';
import { NextProjectCard } from '@/components/NextProjectCard';
import { ProjectCoverPlate } from '@/components/ProjectCoverPlate';
import { SplitReveal } from '@/components/SplitReveal';
import { Reveal } from '@/components/motion';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: `Project Not Found | ${SITE.brand}` };
  return {
    title: `${project.title} | ${SITE.fullName}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = project.nextSlug
    ? getProjectBySlug(project.nextSlug) ?? null
    : null;

  // Only show Highlights section if there's at least one slide with an image
  // that is different from the heroImage (i.e. genuinely new visual info).
  const hasVisualSlides = project.gallery.some(
    (item) => item.image && item.image !== project.heroImage
  );

  return (
    <div className="detail-page">
      {/* Project Header & Hero */}
      <section className="detail-hero">
        <div className="container">
          <div className="detail-topbar">
            <p className="section-label">PROJECT</p>
            <Link href="/work" className="detail-back font-mono">
              <ArrowLeft size={14} strokeWidth={2.2} />
              <span>BACK TO WORK</span>
            </Link>
          </div>
          <div className="section-rule" aria-hidden="true" />

          <div className="detail-header-grid">
            <div className="detail-header-main">
              <div className="detail-meta font-mono">
                <span className="detail-meta__index">{project.index}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
                <span aria-hidden="true">/</span>
                <span>{project.year}</span>
              </div>

              <SplitReveal
                as="h1"
                className="heading-display detail-title"
                immediate
                stagger={0.06}
              >
                {project.title}
              </SplitReveal>
            </div>

            <Reveal preset="copy" immediate className="detail-summary-wrap">
              <p className="body-copy detail-summary">{project.summary}</p>
            </Reveal>
          </div>

          <Reveal preset="visual" immediate className="detail-hero-media-wrap">
            {project.heroImage || project.coverImage ? (
              <div className="detail-media-frame detail-media-frame--shot">
                <img
                  src={project.heroImage ?? project.coverImage}
                  alt={`Screenshot proyek ${project.title}`}
                  className="detail-media-img detail-media-img--shot"
                />
              </div>
            ) : (
              <div className="detail-media-frame detail-media-frame--plate">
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
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Overview */}
      <section className="detail-section">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">OVERVIEW</p>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <div className="detail-overview-grid">
            <div className="detail-overview-lead">
              <SplitReveal
                as="h2"
                className="heading-display"
                accentDot
                stagger={0.07}
              >
                THE IDEA.
              </SplitReveal>
            </div>

            <div className="detail-overview-body">
              <Reveal preset="copy">
                <p className="body-copy detail-overview-copy">
                  {project.overview}
                </p>
              </Reveal>

              <div className="detail-specs">
                <div className="detail-spec-row">
                  <p className="section-label">ROLE</p>
                  <p className="body-copy">{project.role}</p>
                </div>
                <div className="detail-spec-row">
                  <p className="section-label">TECH &amp; SCOPE</p>
                  <p className="body-copy">{project.services}</p>
                </div>
                <div className="detail-spec-row">
                  <p className="section-label">STATUS</p>
                  <p className="body-copy">{project.statusNote}</p>
                </div>
                {project.liveUrl && (
                  <div className="detail-spec-row">
                    <p className="section-label">LIVE DEMO</p>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-repo-link font-mono"
                    >
                      <span>OPEN LIVE DEMO</span>
                      <ArrowUpRight size={14} strokeWidth={2.2} />
                    </a>
                  </div>
                )}
                {project.repoUrl && (
                  <div className="detail-spec-row">
                    <p className="section-label">REPOSITORY</p>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-repo-link font-mono"
                    >
                      <span>OPEN GITHUB REPO</span>
                      <ArrowUpRight size={14} strokeWidth={2.2} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="detail-metrics">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="detail-metric">
                  <span className="detail-metric__value font-display">
                    {metric.value}
                  </span>
                  <span className="detail-metric__label font-mono">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {(project.challenge || project.solution) && (
            <div className="detail-case-grid">
              {project.challenge && (
                <div className="detail-case-block">
                  <p className="section-label section-label--accent">
                    TANTANGAN
                  </p>
                  <p className="body-copy">{project.challenge}</p>
                </div>
              )}
              {project.solution && (
                <div className="detail-case-block">
                  <p className="section-label section-label--accent">
                    SOLUSI &amp; IMPLEMENTASI
                  </p>
                  <p className="body-copy">{project.solution}</p>
                </div>
              )}
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="detail-highlights">
              <p className="section-label section-label--accent">
                FITUR UTAMA (DARI REPOSITORI GITHUB)
              </p>
              <ul className="detail-highlights__list">
                {project.highlights.map((item, idx) => (
                  <li key={item} className="detail-highlights__item">
                    <span className="font-mono detail-highlights__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="body-copy">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Highlights — only shown when there are genuinely new visual slides */}
      {hasVisualSlides && (
        <section className="detail-section">
          <div className="container">
            <div className="home-section__header">
              <p className="section-label">HIGHLIGHTS</p>
              <div className="section-rule" aria-hidden="true" />
            </div>

            <div className="detail-gallery-heading">
              <SplitReveal
                as="h2"
                className="heading-display"
                accentDot
                stagger={0.065}
              >
                A CLOSER LOOK.
              </SplitReveal>
            </div>

            <div className="detail-gallery">
              {project.gallery
                .filter(
                  (item) => item.image && item.image !== project.heroImage
                )
                .map((item) => (
                  <Reveal key={item.label} preset="visual">
                    <figure className="detail-gallery-frame detail-gallery-frame--shot">
                      <div className="detail-gallery-shot-wrap">
                        <img
                          src={item.image}
                          alt={`${project.title} — ${item.title}`}
                          loading="lazy"
                          className="detail-media-img detail-media-img--shot"
                        />
                      </div>
                      <figcaption className="detail-gallery-caption">
                        <span className="section-label">{item.label}</span>
                        <p className="body-copy body-copy--muted">{item.caption}</p>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* More Work */}
      <section className="detail-section">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">MORE WORK</p>
            <div className="section-rule" aria-hidden="true" />
          </div>

          <NextProjectCard nextProject={nextProject} />
        </div>
      </section>
    </div>
  );
}
