'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'motion/react';

type Easing = [number, number, number, number];
const EASE: Easing = [0.22, 0.85, 0.25, 1];

interface AnimatedRuleProps {
  className?: string;
}

/**
 * A 1px horizontal rule that grows from left to right when it enters the viewport.
 * Replaces the static .section-rule div in section headers.
 */
export function AnimatedRule({ className }: AnimatedRuleProps) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 1,
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ overflow: 'hidden', width: '100%', height: '1px' }}
      className={className}
    >
      <motion.div
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'var(--stroke)',
          transformOrigin: 'left center',
        }}
        initial={{ scaleX: shouldReduce ? 1 : 0 }}
        animate={inView || shouldReduce ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.72, ease: EASE }}
      />
    </div>
  );
}
