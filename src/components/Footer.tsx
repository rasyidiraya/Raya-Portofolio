'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { HeroCta, UnderlineLink } from './Controls';
import { EDITORIAL_EASE, Reveal } from './motion';
import { PROJECTS, SITE } from '@/data/projects';

const VALID_PATHS = new Set([
  '/',
  '/work',
  '/about',
  '/contact',
  ...PROJECTS.map((p) => `/work/${p.slug}`),
]);

export function Footer() {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const isContact = pathname === '/contact';
  const isUnknownRoute = !VALID_PATHS.has(pathname);
  const showInquiry = !isContact && !isUnknownRoute;

  return (
    <footer className="ruri-footer">
      <div className="container ruri-footer__top">
        {showInquiry ? (
          <>
            <p className="section-label section-label--accent ruri-footer__kicker">
              GET IN TOUCH
            </p>
            <div className="ruri-footer__rule" aria-hidden="true" />

            <div className="ruri-footer__grid">
              <div className="ruri-footer__headline-col">
                <Reveal preset="title">
                  <h2 className="ruri-footer__heading">
                    ONE MORE
                    <br />
                    THING.
                  </h2>
                </Reveal>
              </div>

              <div className="ruri-footer__inquiry">
                <span className="ruri-footer__short-rule" aria-hidden="true" />
                <Reveal preset="copy">
                  <p className="body-copy ruri-footer__copy">
                    {SITE.footerSummary}
                  </p>
                </Reveal>
                <div className="ruri-footer__cta">
                  <HeroCta href="/contact" label="GET IN TOUCH" />
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="ruri-footer__rule" aria-hidden="true" />
        )}

        <div className="ruri-footer__explore">
          <p className="section-label section-label--accent">
            {showInquiry ? `EXPLORE ${SITE.brand}` : 'SITE INDEX / 00—03'}
          </p>
          <nav className="ruri-footer__links" aria-label="Footer navigation">
            {!showInquiry && <UnderlineLink href="/" label="Home" />}
            <UnderlineLink href="/work" label="Work" />
            <UnderlineLink href="/about" label="About" />
            <UnderlineLink href="/contact" label="Contact" />
          </nav>
        </div>
      </div>

      {/* Finale full-width dark ink band with giant wordmark + signal red dot */}
      <div className="ruri-footer__finale-band" aria-hidden="true">
        <div className="container ruri-footer__finale">
          <Reveal preset="title" className="ruri-footer__wordmark-wrap">
            <div className="ruri-footer__wordmark ruri-footer__wordmark--wide">
              <span>{SITE.brand}</span>
              <motion.span
                className="ruri-footer__period-dot"
                initial={shouldReduce ? false : { y: -14, opacity: 0.18 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={
                  shouldReduce
                    ? { duration: 0 }
                    : { duration: 0.56, delay: 0.04, ease: EDITORIAL_EASE }
                }
              />
            </div>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
