'use client';

import * as React from 'react';
import Link from 'next/link';
import { StudioCard, StudioDefinition } from '@aeo-nexus/ui';

export interface PublicStudioCardProps {
  studio: StudioDefinition;
  className?: string;
}

export function PublicStudioCard({ studio, className }: PublicStudioCardProps) {
  return (
    <StudioCard
      studio={studio}
      className={className}
      renderLink={({ href, className: cls, children }) => (
        <Link href={href} className={cls}>
          {children}
        </Link>
      )}
    />
  );
}
