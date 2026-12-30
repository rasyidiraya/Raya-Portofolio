'use client';

import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Subtle 2px Signal Red reading progress hairline along the bottom of the sticky header.
 */
export function ScrollProgress() {
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="ruri-scroll-progress"
      style={{ scaleX }}
    />
  );
}
