'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from './Icons';
import { WIPE_SPRING } from './motion';

interface HeroCtaProps {
  href: string;
  label: string;
  onHoverChange?: (hovered: boolean) => void;
  className?: string;
}

/**
 * Shared Ink button with Signal Red arrow tile on the right.
 * On hover/focus, Signal Red sweeps right -> left using spring (300/60/1).
 * Paper text turns to Ink only inside the swept area (dual clipped layers).
 * Arrow shifts +4px right, -4px up.
 */
export function HeroCta({
  href,
  label,
  onHoverChange,
  className = '',
}: HeroCtaProps) {
  const [engaged, setEngaged] = useState(false);
  const shouldReduce = useReducedMotion();

  const handleEnter = () => {
    setEngaged(true);
    onHoverChange?.(true);
  };
  const handleLeave = () => {
    setEngaged(false);
    onHoverChange?.(false);
  };

  return (
    <Link
      href={href}
      className={`ruri-hero-cta ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
    >
      <span className="ruri-hero-cta__body">
        {/* Base Paper label on Ink background */}
        <span className="ruri-hero-cta__label ruri-hero-cta__label--paper">
          {label}
        </span>

        {/* Signal Red wipe sweeping right -> left with clipped Ink label */}
        <motion.span
          className="ruri-hero-cta__wipe"
          aria-hidden="true"
          initial={false}
          animate={{
            clipPath: engaged
              ? 'inset(0 0% 0 0)'
              : 'inset(0 0 0 100%)',
          }}
          transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
        >
          <span className="ruri-hero-cta__label ruri-hero-cta__label--ink">
            {label}
          </span>
        </motion.span>
      </span>

      <span className="ruri-hero-cta__tile" aria-hidden="true">
        <motion.span
          className="ruri-hero-cta__arrow"
          initial={false}
          animate={{
            x: engaged && !shouldReduce ? 4 : 0,
            y: engaged && !shouldReduce ? -4 : 0,
          }}
          transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
        >
          <ArrowUpRight size={18} strokeWidth={2.2} />
        </motion.span>
      </span>
    </Link>
  );
}

interface UnderlineLinkProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Shared text link ("View Project", Footer nav, 404 "Explore work").
 * 1px Ink baseline; 2px Signal Red underline grows left -> right on hover/focus.
 * Arrow shifts (+4, -4) on hover/focus, (+1, -1) on active press.
 */
export function UnderlineLink({
  href,
  label,
  className = '',
}: UnderlineLinkProps) {
  return (
    <Link href={href} className={`ruri-underline-link ${className}`}>
      <span className="ruri-underline-link__copy">
        <span>{label}</span>
        <span className="ruri-underline-link__rule" aria-hidden="true">
          <span className="ruri-underline-link__signal" />
        </span>
      </span>
      <span className="ruri-underline-link__arrow" aria-hidden="true">
        <ArrowUpRight size={16} strokeWidth={2.1} />
      </span>
    </Link>
  );
}

interface DiagonalArrowProps {
  active: boolean;
  size?: number;
  className?: string;
}

/**
 * Clipped diagonal arrow swap: outgoing exits top-right, incoming enters bottom-left.
 */
export function DiagonalArrow({
  active,
  size = 18,
  className = '',
}: DiagonalArrowProps) {
  const shouldReduce = useReducedMotion();

  return (
    <span className={`ruri-diag-arrow ${className}`} aria-hidden="true">
      <motion.span
        className="ruri-diag-arrow__icon"
        initial={false}
        animate={
          shouldReduce
            ? { x: 0, y: 0 }
            : active
              ? { x: '135%', y: '-135%' }
              : { x: 0, y: 0 }
        }
        transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
      >
        <ArrowUpRight size={size} strokeWidth={2.1} />
      </motion.span>
      <motion.span
        className="ruri-diag-arrow__icon ruri-diag-arrow__icon--incoming"
        initial={false}
        animate={
          shouldReduce
            ? { x: '-135%', y: '135%' }
            : active
              ? { x: 0, y: 0 }
              : { x: '-135%', y: '135%' }
        }
        transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
      >
        <ArrowUpRight size={size} strokeWidth={2.1} />
      </motion.span>
    </span>
  );
}

interface EditorialButtonProps {
  href: string;
  label: string;
}

/**
 * About page "Selected Work" editorial button ("EXPLORE THE WORK").
 * Red box behind the arrow rises from bottom to center on hover/focus.
 * Arrow swaps diagonally inside clipped mask.
 */
export function EditorialButton({ href, label }: EditorialButtonProps) {
  const [engaged, setEngaged] = useState(false);
  const shouldReduce = useReducedMotion();

  return (
    <Link
      href={href}
      className="ruri-editorial-btn"
      onMouseEnter={() => setEngaged(true)}
      onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)}
      onBlur={() => setEngaged(false)}
    >
      <span className="ruri-editorial-btn__label">{label}</span>
      <span className="ruri-editorial-btn__tile" aria-hidden="true">
        <motion.span
          className="ruri-editorial-btn__fill"
          initial={false}
          animate={{
            y: engaged ? '0%' : '100%',
          }}
          transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
        />
        <span className="ruri-editorial-btn__arrow">
          <DiagonalArrow active={engaged} size={22} />
        </span>
      </span>
    </Link>
  );
}
