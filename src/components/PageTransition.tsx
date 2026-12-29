'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './motion';

/**
 * Lightweight GPU-composited page transition:
 * - No animation on initial load (fast first paint).
 * - Smooth, crisp 0.28s fade + subtle 10px lift on route change.
 * - Scroll-to-top is handled solely by LenisProvider to avoid double-jump stutter.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const isFirstMount = useRef(true);

  useEffect(() => {
    isFirstMount.current = false;
  }, []);

  if (shouldReduce) {
    return (
      <div
        style={{
          width: '100%',
          flex: '1 0 auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      key={pathname}
      initial={isFirstMount.current ? false : { opacity: 0.01, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
      style={{
        width: '100%',
        flex: '1 0 auto',
        display: 'flex',
        flexDirection: 'column',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  );
}
