import type { Metadata } from 'next';
import {
  CREDENTIALS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PRACTICE_DISCIPLINES,
  SITE,
} from '@/data/projects';
import { EditorialButton } from '@/components/Controls';
import { AnimatedRule } from '@/components/AnimatedRule';
import { Reveal } from '@/components/motion';
import { SplitReveal } from '@/components/SplitReveal';

export const metadata: Metadata = {
  title: `About ${SITE.fullName} \u2014 Web Developer`,
  description: SITE.heroDescription,
};

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Introduction */}
      <section className="about-intro">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">INTRODUCTION</p>
            <AnimatedRule />
          </div>

          <div className="about-intro-grid">
            <div className="about-intro-copy">
              <p className="section-label section-label--accent">
                {SITE.fullName.toUpperCase()} (@{SITE.handle.toUpperCase()})
              </p>
              <SplitReveal as="h1" className="heading-display about-intro__title" immediate stagger={0.06}>
                ALWAYS IN THE MAKING.
              </SplitReveal>
              <Reveal preset="copy" immediate>
                <p className="about-role font-mono">
                  <span className="hero-role__chip">{SITE.role}</span>
                  <span aria-hidden="true">/</span>
                  <span className="hero-role__chip">{SITE.location.toUpperCase()}</span>
                </p>
              </Reveal>
              <Reveal preset="copy" immediate>
                <p className="body-copy about-intro__desc">
                  Tersertifikasi BNSP Junior Programmer — mengerjakan proyek web dari company profile UMKM hingga sistem MVC, sambil mendalami Kali Linux &amp; Python.
                </p>
              </Reveal>
            </div>

            <Reveal preset="visual" immediate className="about-portrait-wrap">
              <div className="about-portrait-frame">
                <img
                  src="/images/rasyidi/profile/about.jpg"
                  alt={`Portrait of ${SITE.fullName}`}
                  width={1098}
                  height={1402}
                  loading="lazy"
                  className="about-portrait__img"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="about-manifesto">
        <div className="container">
          <div className="about-manifesto__panel">
            <Reveal preset="title">
              <SplitReveal as="h2" className="about-manifesto__headline" stagger={0.055}>
                FAST & CLEAN. BUILT FOR REAL USE.
              </SplitReveal>
            </Reveal>
            <Reveal preset="copy">
              <p className="body-copy about-manifesto__copy">
                Saya membangun situs yang cepat, rapi, dan mudah dirawat — mulai
                dari company profile UMKM hingga sistem administrasi berbasis
                MVC dan role-based access control.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Technical Focus */}
      <section className="about-section">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">TECHNICAL FOCUS</p>
            <AnimatedRule />
          </div>

          <div className="about-section__heading">
            <SplitReveal
              as="h2"
              className="heading-display"
              accentDot
              stagger={0.06}
            >
              WHAT I WORK ON.
            </SplitReveal>
          </div>

          <div className="practice-list">
            {PRACTICE_DISCIPLINES.map((item) => (
              <article key={item.index} className="practice-row">
                <div className="practice-row__content">
                  <span className="practice-row__index font-mono">
                    {item.index}
                  </span>
                  <Reveal preset="title">
                    <h3 className="heading-item practice-row__title">
                      {item.title}
                    </h3>
                  </Reveal>
                  <Reveal preset="copy">
                    <p className="body-copy body-copy--muted">
                      {item.description}
                    </p>
                  </Reveal>
                  <Reveal preset="copy">
                    <p className="body-copy body-copy--muted" style={{ marginTop: '6px' }}>
                      {item.stack.join(' \u00B7 ')}
                    </p>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience, Education & Credentials */}
      <section className="about-section">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">EXPERIENCE, EDUCATION &amp; CREDENTIALS</p>
            <AnimatedRule />
          </div>

          <div className="resume-grid">
            <div className="resume-col">
              <h3 className="section-label section-label--accent resume-col__head">
                EXPERIENCE
              </h3>
              {EXPERIENCE_ITEMS.map((item) => (
                <article key={item.title} className="resume-item">
                  <p className="font-mono resume-item__period">{item.period}</p>
                  <h4 className="heading-item">{item.title}</h4>
                  <p className="font-mono resume-item__role">{item.role}</p>
                  <p className="body-copy body-copy--muted">{item.detail}</p>
                </article>
              ))}
            </div>

            <div className="resume-col">
              <h3 className="section-label section-label--accent resume-col__head">
                EDUCATION
              </h3>
              {EDUCATION_ITEMS.map((item) => (
                <article key={item.title} className="resume-item">
                  <p className="font-mono resume-item__period">{item.period}</p>
                  <h4 className="heading-item">{item.title}</h4>
                  <p className="font-mono resume-item__role">{item.role}</p>
                  <p className="body-copy body-copy--muted">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="credentials-block">
            <p className="section-label section-label--accent resume-col__head">
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </p>
            <div className="credentials-list">
              {CREDENTIALS.map((cred) => (
                <div key={cred.title} className="credential-row">
                  <span className="font-mono credential-row__year">
                    {cred.year}
                  </span>
                  <span className="credential-row__title">{cred.title}</span>
                  <span className="font-mono credential-row__issuer">
                    {cred.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="about-section">
        <div className="container">
          <div className="home-section__header">
            <p className="section-label">SELECTED WORK</p>
            <AnimatedRule />
          </div>

          <div className="about-selected-cta">
            <EditorialButton href="/work" label="EXPLORE THE WORK" />
          </div>
        </div>
      </section>
    </div>
  );
}