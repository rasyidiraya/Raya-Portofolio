'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { GridIcon, HomeIcon, MailIcon, UserIcon } from './Icons';

const ITEMS = [
  { href: '/', label: 'HOME', Icon: HomeIcon },
  { href: '/about', label: 'ABOUT', Icon: UserIcon },
  { href: '/work', label: 'WORK', Icon: GridIcon },
  { href: '/contact', label: 'CONTACT', Icon: MailIcon },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();
  const shouldReduce = useReducedMotion();

  const isCurrent = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/work') return pathname === '/work' || pathname.startsWith('/work/');
    return pathname === href;
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile bottom navigation">
      {ITEMS.map(({ href, label, Icon }) => {
        const active = isCurrent(href);
        return (
          <Link
            key={href}
            href={href}
            className={`mobile-bottom-nav__item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            {active && (
              <motion.span
                layoutId="mobile-bottom-nav-indicator"
                className="mobile-bottom-nav__indicator"
                aria-hidden="true"
                transition={
                  shouldReduce
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 36 }
                }
              />
            )}
            <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
            <span className="mobile-bottom-nav__label font-mono">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
