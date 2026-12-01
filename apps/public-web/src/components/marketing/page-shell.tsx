import * as React from 'react';
import { PublicHeader } from '../layout/public-header';
import { PublicFooter } from '../layout/public-footer';

export interface PublicPageShellProps {
  children: React.ReactNode;
}

export function PublicPageShell({ children }: PublicPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-nexus-bg text-nexus-text">
      <PublicHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
