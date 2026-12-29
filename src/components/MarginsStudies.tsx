'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE, Reveal } from './motion';

export function MarginsStudies() {
  const shouldReduce = useReducedMotion();
  const [fiveActive, setFiveActive] = useState(false);
  const [typeActive, setTypeActive] = useState(false);
  const [frameActive, setFrameActive] = useState(false);

  return (
    <div className="margins-grid">
      {/* Study 01: Graphic Study — panel scales 105%, red ring shrinks 94% in 650ms */}
      <article className="margin-study margin-study--five">
        <Reveal preset="artwork">
          <div
            className="five-forms"
            role="button"
            tabIndex={0}
            aria-pressed={fiveActive}
            aria-label="Halftone composition study — arahkan kursor, fokus, atau tekan untuk eksplorasi"
            onMouseEnter={() => setFiveActive(true)}
            onMouseLeave={() => setFiveActive(false)}
            onFocus={() => setFiveActive(true)}
            onBlur={() => setFiveActive(false)}
            onClick={() => setFiveActive((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFiveActive((v) => !v);
              }
            }}
          >
            <motion.div
              className="five-forms__ring"
              aria-hidden="true"
              initial={false}
              animate={{
                scale: fiveActive && !shouldReduce ? 0.94 : 1,
              }}
              transition={
                shouldReduce
                  ? { duration: 0 }
                  : { duration: 0.65, ease: EDITORIAL_EASE }
              }
            />
            <motion.img
              src="/images/margin-five-forms.png"
              alt="Five overlapping red, cream and gray panels containing a halftone mountain panorama, encircled by a red ring"
              className="five-forms__img"
              width={1672}
              height={941}
              initial={false}
              animate={{
                scale: fiveActive && !shouldReduce ? 1.05 : 1,
              }}
              transition={
                shouldReduce
                  ? { duration: 0 }
                  : { duration: 0.65, ease: EDITORIAL_EASE }
              }
            />
            <span className="reg-corner reg-corner--tl" aria-hidden="true" />
            <span className="reg-corner reg-corner--tr" aria-hidden="true" />
            <span className="reg-corner reg-corner--bl" aria-hidden="true" />
            <span className="reg-corner reg-corner--br" aria-hidden="true" />
          </div>
        </Reveal>
        <p className="margin-study__caption">01 / FIVE FORMS — COMPOSITIONAL STUDY</p>
      </article>

      {/* Right column: Study 02 + Study 03 stacked on desktop */}
      <div className="margins-side">
        {/* Study 02: Type in Contrast — circle shifts 18px left in 460ms */}
        <article className="margin-study margin-study--type">
          <Reveal preset="artwork">
            <div
              className="type-contrast"
              role="button"
              tabIndex={0}
              aria-pressed={typeActive}
              aria-label="Type in Contrast UI study — arahkan kursor, fokus, atau tekan untuk eksplorasi"
              onMouseEnter={() => setTypeActive(true)}
              onMouseLeave={() => setTypeActive(false)}
              onFocus={() => setTypeActive(true)}
              onBlur={() => setTypeActive(false)}
              onClick={() => setTypeActive((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setTypeActive((v) => !v);
                }
              }}
            >
              <motion.div
                className="type-contrast__circle"
                aria-hidden="true"
                initial={false}
                animate={{
                  x: typeActive && !shouldReduce ? -18 : 0,
                }}
                transition={
                  shouldReduce
                    ? { duration: 0 }
                    : { duration: 0.46, ease: EDITORIAL_EASE }
                }
              />
              <div className="type-contrast__content">
                <div className="type-contrast__specimen" aria-hidden="true">
                  Aa 09.
                </div>
                <div className="type-contrast__meta">
                  <span>TYPE STUDY / 09</span>
                  <span>FORM / CONTRAST</span>
                </div>
              </div>
            </div>
          </Reveal>
          <p className="margin-study__caption">02 / TYPE IN CONTRAST — UI SYSTEM</p>
        </article>

        {/* Study 03: Responsive Viewport Frame — exposure & focus indicator appear; brackets shrink 109% -> 100% */}
        <article className="margin-study margin-study--camera">
          <Reveal preset="artwork">
            <div
              className="viewport-study"
              role="button"
              tabIndex={0}
              aria-pressed={frameActive}
              aria-label="Responsive viewport focus study — arahkan kursor, fokus, atau tekan untuk mengaktifkan frame fokus"
              onMouseEnter={() => setFrameActive(true)}
              onMouseLeave={() => setFrameActive(false)}
              onFocus={() => setFrameActive(true)}
              onBlur={() => setFrameActive(false)}
              onClick={() => setFrameActive((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFrameActive((v) => !v);
                }
              }}
            >
              <div className="viewport-study__grid" aria-hidden="true" />
              <div className="viewport-study__top font-mono" aria-hidden="true">
                <span>VIEWPORT / GRID</span>
                <span>1200 · 810 · 390 · 320</span>
              </div>

              <div className="viewport-study__screen" aria-hidden="true">
                <div className="viewport-study__crosshair" />

                <motion.div
                  className="ruri-camera__exposure"
                  initial={false}
                  animate={{ opacity: frameActive ? 1 : 0 }}
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : { duration: 0.24, ease: 'easeOut' }
                  }
                />

                <motion.div
                  className="ruri-camera__brackets"
                  initial={false}
                  animate={{
                    opacity: frameActive ? 1 : 0,
                    scale: frameActive || shouldReduce ? 1 : 1.09,
                  }}
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : { duration: 0.36, ease: EDITORIAL_EASE }
                  }
                >
                  <span className="ruri-camera__corner ruri-camera__corner--tl" />
                  <span className="ruri-camera__corner ruri-camera__corner--tr" />
                  <span className="ruri-camera__corner ruri-camera__corner--bl" />
                  <span className="ruri-camera__corner ruri-camera__corner--br" />
                </motion.div>

                <motion.div
                  className="ruri-camera__focus-indicator"
                  initial={false}
                  animate={{ opacity: frameActive ? 1 : 0 }}
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : { duration: 0.22, ease: 'easeOut' }
                  }
                >
                  <span className="ruri-camera__focus-dot" />
                  <span>FOCUS LOCK</span>
                </motion.div>

                <span className="viewport-study__spec font-mono">
                  BDG / 6.9175° S · 107.6191° E
                </span>
              </div>
            </div>
          </Reveal>
          <p className="margin-study__caption">
            03 / VIEWPORT FOCUS — INTERACTION STUDY
          </p>
        </article>
      </div>
    </div>
  );
}
