'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EDITORIAL_EASE = [0.22, 0.85, 0.25, 1] as const;

export const WIPE_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 60,
  mass: 1,
};

export type RevealPreset =
  | 'title'
  | 'copy'
  | 'visual'
  | 'artwork'
  | 'workTitle'
  | 'radar';

// Max Y offset: desktop 24px, mobile 16px (capped per spec)
const PRESETS: Record<
  RevealPreset,
  { desktopY: number; desktopMs: number; mobileY: number; mobileMs: number }
> = {
  title:     { desktopY: 24, desktopMs: 700, mobileY: 16, mobileMs: 580 },
  copy:      { desktopY: 16, desktopMs: 700, mobileY: 12, mobileMs: 580 },
  visual:    { desktopY: 24, desktopMs: 560, mobileY: 16, mobileMs: 460 },
  artwork:   { desktopY: 24, desktopMs: 560, mobileY: 16, mobileMs: 460 },
  workTitle: { desktopY: 24, desktopMs: 700, mobileY: 16, mobileMs: 580 },
  radar:     { desktopY: 20, desktopMs: 520, mobileY: 14, mobileMs: 440 },
};

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 809.98px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isMobile;
}

export function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return canHover;
}

interface RevealProps {
  preset: RevealPreset;
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
  style?: React.CSSProperties;
}

export function Reveal({
  preset,
  children,
  className,
  immediate = false,
  style,
}: RevealProps) {
  const isMobile = useIsMobile();
  const shouldReduce = useReducedMotion();
  const cfg = PRESETS[preset];

  const offsetY = shouldReduce ? 0 : isMobile ? cfg.mobileY : cfg.desktopY;
  const duration = shouldReduce ? 0 : (isMobile ? cfg.mobileMs : cfg.desktopMs) / 1000;

  // Scroll-triggered reveals also fade opacity (immediate ones don't need it —
  // they are already visible on mount).
  if (immediate) {
    return (
      <motion.div
        className={className}
        style={{ willChange: 'transform, opacity', ...style }}
        initial={shouldReduce ? false : { y: offsetY, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={{ willChange: 'transform, opacity', ...style }}
      initial={shouldReduce ? false : { y: offsetY, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some', margin: '0px 0px -32px 0px' }}
      transition={{ duration, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface MountRiseProps {
  desktopY: number;
  desktopMs: number;
  mobileY: number;
  mobileMs: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ariaHidden?: boolean;
}

export function MountRise({
  desktopY,
  desktopMs,
  mobileY,
  mobileMs,
  children,
  className,
  style,
  ariaHidden,
}: MountRiseProps) {
  const isMobile = useIsMobile();
  const shouldReduce = useReducedMotion();

  const offsetY = shouldReduce ? 0 : isMobile ? mobileY : desktopY;
  const duration = shouldReduce ? 0 : (isMobile ? mobileMs : desktopMs) / 1000;

  return (
    <motion.div
      className={className}
      style={style}
      aria-hidden={ariaHidden}
      initial={shouldReduce ? false : { y: offsetY }}
      animate={{ y: 0 }}
      transition={{ duration, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
