import type { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Create Account',
  description:
    'Create your AEO Nexus account to access your isolated business workspace and AI studios.',
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
