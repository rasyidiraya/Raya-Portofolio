'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum vertical shift in pixels over the element's scroll range */
  offset?: number;
}

/**
 * Subtle GPU-composited vertical parallax tied to scroll position.
 * Disabled automatically when prefers-reduced-motion is active.
 */
export function ParallaxFrame({
  children,
  className,
  offset = 18,
}: ParallaxFrameProps) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y, willChange: 'transform' }}
    >
      {children}
    </motion.div>
  );
}
