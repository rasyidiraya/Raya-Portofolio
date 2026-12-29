import type { Metadata } from 'next';
import { Barlow_Condensed, Space_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import '@/styles/tokens.css';
import '@/styles/components.css';
import '@/styles/pages.css';
import { Navbar } from '@/components/Navbar';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { LenisProvider } from '@/components/LenisProvider';
import { SITE } from '@/data/projects';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: `${SITE.fullName} — Web Developer`,
  description: SITE.heroDescription,
  icons: {
    icon: '/images/favicon-rasyidi.png',
  },
  openGraph: {
    title: `${SITE.fullName} — Web Developer`,
    description: SITE.heroDescription,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.fullName} — Web Developer`,
    description: SITE.heroDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${barlowCondensed.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <LenisProvider />
          <Navbar />
          <PageTransition>
            <main id="main-content" className="page-main">
              {children}
            </main>
          </PageTransition>
          <Footer />
          <MobileBottomNav />
        </MotionConfig>
      </body>
    </html>
  );
}
