'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GridIcon, HomeIcon, MailIcon, UserIcon } from './Icons';

const ITEMS = [
  { href: '/', label: 'HOME', Icon: HomeIcon },
  { href: '/work', label: 'WORK', Icon: GridIcon },
  { href: '/about', label: 'ABOUT', Icon: UserIcon },
  { href: '/contact', label: 'CONTACT', Icon: MailIcon },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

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
            <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
            <span className="mobile-bottom-nav__label font-mono">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
