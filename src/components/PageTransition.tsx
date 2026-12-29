'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './motion';

/**
 * Page transition wrapper:
 * - Simple fade-in + y-rise (opacity 0->1, y 8px->0, 0.45s).
 * - First mount is NOT animated.
 * - key={pathname} ensures fade triggers on every navigation.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const id = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, 0);
    return () => clearTimeout(id);
  }, [pathname]);

  if (shouldReduce) {
    return (
      <div style={{ width: '100%', flex: '1 0 auto', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      style={{ width: '100%', flex: '1 0 auto', display: 'flex', flexDirection: 'column' }}
    >
      {children}
    </motion.div>
  );
}