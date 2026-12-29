'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'motion/react';

type Easing = [number, number, number, number];
const EDITORIAL_EASE: Easing = [0.22, 0.85, 0.25, 1];

interface SplitRevealProps {
  /** Text content to split per character (hero) or per word (sections) */
  children: string;
  /** HTML tag to render as — default div */
  as?: React.ElementType;
  className?: string;
  /** Split mode: 'char' animates per letter, 'word' per word */
  mode?: 'char' | 'word';
  /** Delay before first item (seconds) */
  delay?: number;
  /** Stagger between items (seconds) */
  stagger?: number;
  /** Animation duration per item (seconds) */
  duration?: number;
  /** If true, animate immediately on mount instead of waiting for scroll */
  immediate?: boolean;
}

export function SplitReveal({
  children,
  as: Tag = 'div',
  className,
  mode = 'word',
  delay = 0,
  stagger = 0.06,
  duration = 0.6,
  immediate = false,
}: SplitRevealProps) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.15,
  });

  const shouldAnimate = immediate ? true : inView;

  const items: string[] =
    mode === 'char'
      ? children.split('')
      : children.split(' ');

  return (
    <Tag ref={ref} className={className} aria-label={children}>
      {items.map((item, i) => {
        const isSpace = mode === 'char' && item === ' ';
        if (isSpace) {
          return <span key={i} aria-hidden="true">&nbsp;</span>;
        }

        return (
          <span
            key={i}
            aria-hidden="true"
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
            }}
          >
            <motion.span
              style={{ display: 'inline-block' }}
              initial={shouldReduce ? false : { y: '110%', opacity: 0 }}
              animate={
                shouldAnimate && !shouldReduce
                  ? { y: '0%', opacity: 1 }
                  : shouldReduce
                  ? { y: '0%', opacity: 1 }
                  : { y: '110%', opacity: 0 }
              }
              transition={{
                duration: shouldReduce ? 0 : duration,
                delay: shouldReduce ? 0 : delay + i * stagger,
                ease: EDITORIAL_EASE,
              }}
            >
              {item}
            </motion.span>
            {/* space between words in word-mode */}
            {mode === 'word' && i < items.length - 1 && '\u00A0'}
          </span>
        );
      })}
    </Tag>
  );
}
