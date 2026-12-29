'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useCanHover } from './motion';

interface CursorLabelProps {
  label?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Wraps a card/link on desktop. A small label follows the cursor while hovering.
 * On touch devices or reduced-motion preference, renders children as-is.
 */
export function CursorLabel({
  label = 'VIEW',
  children,
  className,
}: CursorLabelProps) {
  const shouldReduce = useReducedMotion();
  const canHover = useCanHover();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  const handleMove = useCallback((e: MouseEvent) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !canHover || shouldReduce) return;

    const show = () => setVisible(true);
    const hide = () => setVisible(false);

    el.addEventListener('mouseenter', show);
    el.addEventListener('mouseleave', hide);
    el.addEventListener('mousemove', handleMove as EventListener);

    return () => {
      el.removeEventListener('mouseenter', show);
      el.removeEventListener('mouseleave', hide);
      el.removeEventListener('mousemove', handleMove as EventListener);
    };
  }, [canHover, shouldReduce, handleMove]);

  return (
    <div ref={wrapRef} className={className} style={{ position: 'relative' }}>
      {children}
      {canHover && !shouldReduce && (
        <motion.span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            pointerEvents: 'none',
            zIndex: 10,
            x: pos.x - 24,
            y: pos.y - 24,
            fontFamily: 'var(--font-ibm-plex-mono), monospace',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            color: 'var(--paper)',
            background: 'var(--ink)',
            padding: '5px 9px',
            whiteSpace: 'nowrap',
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={
            visible
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.8 }
          }
          transition={{ duration: 0.15, ease: 'easeOut' }}
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}
