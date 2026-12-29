import React from 'react';
import type { Metadata } from 'next';
import { NotFoundInteractive } from '@/components/NotFoundInteractive';
import { SITE } from '@/data/projects';

export const metadata: Metadata = {
  title: `Page Not Found | ${SITE.brand}`,
  description: 'The page you’re looking for has moved or no longer exists.',
};

export default function NotFound() {
  return <NotFoundInteractive />;
}
