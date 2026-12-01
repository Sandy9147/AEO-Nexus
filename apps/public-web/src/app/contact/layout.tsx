import type { Metadata } from 'next';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Send an inquiry to the AEO Nexus team regarding platform architecture, agency workspaces, enterprise planning, or security.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
