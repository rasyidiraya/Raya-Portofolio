'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, CloseIcon, PlusIcon } from './Icons';
import { WIPE_SPRING } from './motion';
import { SITE } from '@/data/projects';

const NAV_ITEMS = [
  { href: '/work', label: 'WORK', arrow: 'up-right' as const },
  { href: '/about', label: 'ABOUT', arrow: 'right' as const },
  { href: '/contact', label: 'CONTACT', arrow: 'right' as const },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const shouldReduce = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen]);

  const isCurrent = (href: string) =>
    href === '/work' ? pathname === '/work' || pathname.startsWith('/work/') : pathname === href;

  return (
    <header ref={navRef} className="ruri-navbar">
      <div className="ruri-navbar__inner">
        <Link href="/" className="ruri-navbar__wordmark" aria-label={`${SITE.fullName} Home`}>
          <span>{SITE.brand}</span>
          <span className="ruri-navbar__dot">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="ruri-navbar__desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isCurrent(item.href);
            const engaged = hoveredHref === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="ruri-nav-item"
                aria-current={active ? 'page' : undefined}
                onMouseEnter={() => setHoveredHref(item.href)}
                onMouseLeave={() => setHoveredHref(null)}
                onFocus={() => setHoveredHref(item.href)}
                onBlur={() => setHoveredHref(null)}
              >
                <span className="ruri-nav-item__layer ruri-nav-item__layer--ink">
                  <span className="ruri-nav-item__meta">
                    <span className="ruri-nav-item__arrow">
                      {item.arrow === 'up-right' ? (
                        <ArrowUpRight size={12} strokeWidth={2.2} />
                      ) : (
                        <ArrowRight size={12} strokeWidth={2.2} />
                      )}
                    </span>
                  </span>
                  <span className="ruri-nav-item__label">{item.label}</span>
                </span>

                <motion.span
                  className="ruri-nav-item__wipe"
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    clipPath: engaged
                      ? 'inset(0 0% 0 0)'
                      : 'inset(0 0 0 100%)',
                  }}
                  transition={shouldReduce ? { duration: 0 } : WIPE_SPRING}
                >
                  <span className="ruri-nav-item__layer ruri-nav-item__layer--paper">
                    <span className="ruri-nav-item__meta">
                      <span className="ruri-nav-item__arrow">
                        {item.arrow === 'up-right' ? (
                          <ArrowUpRight size={12} strokeWidth={2.2} />
                        ) : (
                          <ArrowRight size={12} strokeWidth={2.2} />
                        )}
                      </span>
                    </span>
                    <span className="ruri-nav-item__label">{item.label}</span>
                  </span>
                </motion.span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="ruri-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="ruri-mobile-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="ruri-menu-toggle__label-stack">
            <span className="ruri-menu-toggle__open">MENU</span>
            <span className="ruri-menu-toggle__close">CLOSE</span>
          </span>
          <span className="ruri-menu-toggle__tile" aria-hidden="true">
            <span className="ruri-menu-toggle__icon ruri-menu-toggle__icon--open">
              <PlusIcon size={15} strokeWidth={2.2} />
            </span>
            <span className="ruri-menu-toggle__icon ruri-menu-toggle__icon--close">
              <CloseIcon size={15} strokeWidth={2.2} />
            </span>
          </span>
        </button>
      </div>

      {/* Mobile drawer */}
      <nav
        id="ruri-mobile-drawer"
        className="ruri-mobile-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="ruri-mobile-drawer__inner">
          <p className="ruri-mobile-drawer__caption">MENU</p>
          <ul className="ruri-mobile-drawer__list">
            {NAV_ITEMS.map((item) => {
              const active = isCurrent(item.href);
              return (
                <li key={item.href} className="ruri-mobile-drawer__row">
                  <Link
                    href={item.href}
                    className="ruri-mobile-drawer__link"
                    aria-current={active ? 'page' : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="ruri-mobile-drawer__label">{item.label}</span>
                    <span className="ruri-mobile-drawer__arrow" aria-hidden="true">
                      <ArrowUpRight size={20} strokeWidth={2.1} />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
