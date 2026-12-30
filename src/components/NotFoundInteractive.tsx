'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HeroCta, UnderlineLink } from './Controls';
import { SplitReveal } from './SplitReveal';
import { EDITORIAL_EASE, Reveal, useCanHover } from './motion';

export function NotFoundInteractive() {
  const canHover = useCanHover();
  const shouldReduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const alwaysLocked = !canHover || Boolean(shouldReduce);
  const isLocked = alwaysLocked || hovered;

  return (
    <section className="notfound-section">
      <div className="container notfound-grid">
        <Reveal preset="radar" immediate className="notfound-radar-wrap">
          <div
            className="radar-stage"
            role="img"
            aria-label={
              isLocked
                ? 'Radar terkunci ke sinyal beranda'
                : 'Radar sedang mencari sinyal halaman'
            }
          >
            <div className="radar-grid" aria-hidden="true" />
            <img
              src="/images/radar-base.svg"
              alt=""
              className="radar-layer radar-layer--base"
              aria-hidden="true"
            />
            <motion.img
              src="/images/radar-beam.svg"
              alt=""
              className="radar-layer radar-layer--beam"
              aria-hidden="true"
              initial={false}
              animate={{
                rotate: isLocked ? 0 : -72,
              }}
              transition={
                alwaysLocked
                  ? { duration: 0 }
                  : { duration: 0.48, ease: EDITORIAL_EASE }
              }
            />
            <motion.img
              src="/images/radar-lock.svg"
              alt=""
              className="radar-layer radar-layer--lock"
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: isLocked ? 1 : 0,
              }}
              transition={
                alwaysLocked
                  ? { duration: 0 }
                  : { duration: 0.28, ease: 'easeOut' }
              }
            />
            <div className="radar-status font-mono" aria-hidden="true">
              <span
                className={`radar-status__dot ${
                  isLocked ? 'radar-status__dot--locked' : ''
                }`}
              />
              <span>{isLocked ? 'HOME FOUND' : 'SEARCHING'}</span>
            </div>
            <span className="reg-corner reg-corner--tl radar-corner" aria-hidden="true" />
            <span className="reg-corner reg-corner--tr radar-corner" aria-hidden="true" />
            <span className="reg-corner reg-corner--bl radar-corner" aria-hidden="true" />
            <span className="reg-corner reg-corner--br radar-corner" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="notfound-copy">
          <p className="section-label section-label--accent">404 · SIGNAL LOST</p>
          <SplitReveal
            as="h1"
            className="notfound-heading"
            immediate
            accentDot
            stagger={0.08}
          >
            LOST SIGNAL.
          </SplitReveal>
          <Reveal preset="copy" immediate>
            <p className="body-copy body-copy--muted notfound-desc">
              Halaman yang kamu cari sudah dipindahkan atau tidak tersedia.
              Kembali ke beranda atau jelajahi daftar proyek.
            </p>
          </Reveal>

          <div className="notfound-actions">
            <HeroCta
              href="/"
              label="BACK TO HOME"
              onHoverChange={setHovered}
            />
            <UnderlineLink href="/work" label="Explore work" />
          </div>
        </div>
      </div>
    </section>
  );
}
