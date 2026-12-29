'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Lenis smooth scroll tuned for crisp, responsive feel:
 * - Lighter lerp/duration so wheel & trackpad never feel sluggish or heavy.
 * - Native touch scrolling preserved on phones (syncTouch: false).
 * - Single source of truth for scroll-to-top + lenis.resize() on route change.
 * - Automatically disabled when prefers-reduced-motion is enabled.
 */
export function LenisProvider() {
  const pathname = usePathname();
  const isPopState = useRef(false);
  const isFirstMount = useRef(true);

  useEffect(() => {
    const onPopState = () => {
      isPopState.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
      infinite: false,
      anchors: true,
      autoRaf: true,
    });

    (window as unknown as Record<string, unknown>).__lenis = lenis;

    return () => {
      lenis.destroy();
      delete (window as unknown as Record<string, unknown>).__lenis;
    };
  }, []);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    const lenis = (window as unknown as Record<string, unknown>).__lenis as
      | InstanceType<typeof Lenis>
      | undefined;

    if (isPopState.current) {
      isPopState.current = false;
      if (lenis) requestAnimationFrame(() => lenis.resize());
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
      requestAnimationFrame(() => lenis.resize());
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}
