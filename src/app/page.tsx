import type { Metadata } from 'next';
import { PROJECTS, SITE } from '@/data/projects';
import { HeroCta, UnderlineLink } from '@/components/Controls';
import { HomeWorkCard } from '@/components/HomeWorkCard';
import { SplitReveal } from '@/components/SplitReveal';
import { AnimatedRule } from '@/components/AnimatedRule';
import { ParallaxFrame } from '@/components/ParallaxFrame';
import { MountRise, Reveal } from '@/components/motion';

export const metadata: Metadata = {
  title: `${SITE.fullName} — Web Developer`,
  description: SITE.heroDescription,
};

export default function HomePage() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-copy__top">
                <div className="hero-role">
                  <span className="hero-role__rule" aria-hidden="true" />
                  <span className="hero-role__text section-label">
                    <span className="hero-role__chip">{SITE.role}</span>
                    <span aria-hidden="true">/</span>
                    <span className="hero-role__chip">{SITE.location}</span>
                  </span>
                </div>

                <div className="hero-headings">
                  <SplitReveal
                    as="h1"
                    className="hero-wordmark hero-wordmark--wide"
                    mode="char"
                    immediate
                    stagger={0.032}
                    duration={0.55}
                    delay={0.1}
                  >
                    {SITE.brand + '.'}
                  </SplitReveal>
                  <Reveal preset="title" immediate>
                    <p className="hero-statement">
                      {SITE.heroStatementLine1}
                      <br />
                      {SITE.heroStatementLine2}
                    </p>
                  </Reveal>
                </div>
              </div>

              <div className="hero-copy__bottom">
                <Reveal preset="copy" immediate>
                  <p className="body-copy hero-description">
                    {SITE.heroDescription}
                  </p>
                </Reveal>

                <div className="hero-actions">
                  <HeroCta href="/work" label="VIEW WORK" />
                </div>
              </div>
            </div>

            {/* Right: visual stage */}
            <div className="hero-visual">
              <MountRise
                desktopY={32}
                desktopMs={960}
                mobileY={20}
                mobileMs={820}
                className="hero-bg-layer"
                ariaHidden
              >
                <div className="hero-optical-field" />
                <div className="hero-crosshair">
                  <span className="hero-crosshair__h" />
                  <span className="hero-crosshair__v" />
                </div>
                <div className="hero-bg-rule hero-bg-rule--top" />
                <div className="hero-bg-rule hero-bg-rule--bottom" />
              </MountRise>

              <MountRise
                desktopY={14}
                desktopMs={920}
                mobileY={10}
                mobileMs={780}
                className="hero-upper-reg"
                ariaHidden
              >
                <span className="hero-upper-reg__h" />
                <span className="hero-upper-reg__v" />
              </MountRise>

              <MountRise
                desktopY={80}
                desktopMs={680}
                mobileY={40}
                mobileMs={520}
                className="hero-subject"
              >
                <ParallaxFrame offset={16} className="hero-subject__parallax">
                  <img
                    src="/images/rasyidi/profile/hero-rasyid.webp"
                    alt={`Portrait of ${SITE.fullName}`}
                    width={767}
                    height={1024}
                    fetchPriority="high"
                    decoding="async"
                    className="hero-subject__img"
                  />
                </ParallaxFrame>
              </MountRise>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="home-section">
        <div className="container">
          <div className="home-section__header">
            <div className="home-section__header-row">
              <p className="section-label">SELECTED WORK</p>
              <span className="mobile-swipe-hint font-mono" aria-hidden="true">
                SWIPE →
              </span>
            </div>
            <AnimatedRule />
          </div>

          <div className="home-selected-list">
            {featured.map((project, idx) => (
              <HomeWorkCard
                key={project.slug}
                project={project}
                variant="featured"
                reverse={idx === 1}
              />
            ))}
          </div>

          <div className="home-more-footer">
            <UnderlineLink href="/work" label="VIEW ALL WORK" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="home-section home-section--about">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">ABOUT</p>
            <AnimatedRule />
          </div>

          <div className="home-about-grid">
            <div className="home-about-copy">
              <SplitReveal as="h2" className="heading-display" stagger={0.07}>
                ABOUT RAYA.
              </SplitReveal>
              <Reveal preset="copy">
                <p className="body-copy home-about-desc">
                  Web Developer part-time di NaxtIT, sedang menempuh Teknik Informatika di UTB Bandung.
                </p>
              </Reveal>
              <div className="home-about-cta">
                <UnderlineLink href="/about" label={`MORE ABOUT ${SITE.brand}`} />
              </div>
            </div>

            <Reveal preset="visual" className="home-about-portrait-wrap">
              <div className="home-about-portrait">
                <img
                  src="/images/rasyidi/profile/about.jpg"
                  alt={`Portrait of ${SITE.fullName}`}
                  width={1098}
                  height={1402}
                  loading="lazy"
                  className="home-about-portrait__img"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

