'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

/**
 * Initialises Lenis smooth scroll and ticks it on every rAF.
 *
 * Rules:
 * - Disabled when prefers-reduced-motion is active (native scroll used instead).
 * - `anchors: true` so hash links (#section) work smoothly via Lenis.
 * - On route change: scroll to top immediately (no smooth animation) so the
 *   new page always starts at the top without a visible jump.
 * - Back/forward navigation: browser restores scroll position natively;
 *   we skip the scroll-to-top on popstate.
 */
export function LenisProvider() {
  const pathname = usePathname();
  const isPopState = useRef(false);
  const isFirstMount = useRef(true);

  // Detect browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      isPopState.current = true;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Initialise Lenis once
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
      infinite: false,
      anchors: true,
    });

    (window as unknown as Record<string, unknown>).__lenis = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete (window as unknown as Record<string, unknown>).__lenis;
    };
  }, []);

  // Scroll to top on route change — skip on first mount and popstate
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    if (isPopState.current) {
      // Back/forward: let the browser restore position naturally
      isPopState.current = false;
      return;
    }

    const lenis = (window as unknown as Record<string, unknown>).__lenis as
      | InstanceType<typeof Lenis>
      | undefined;

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}
