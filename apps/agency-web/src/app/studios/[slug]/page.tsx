'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  EmptyState,
  StudioWorkspaceDispatcher,
  buttonVariants,
  getStudioBySlug,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../../components/layout/agency-shell';
import { SparklesIcon } from '../../../components/common/agency-icons';

export default function AgencyStudioDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const studio = getStudioBySlug(params.slug);

  if (!studio) {
    return (
      <AgencyShell breadcrumbs={[{ label: 'AI Studios', href: '/studios' }, { label: 'Not Found' }]}>
        <EmptyState
          icon={SparklesIcon}
          title="Studio not found"
          description="Return to the 28-Studio Agency Launchpad to open an available studio preview."
        />
        <div className="flex justify-center">
          <Link href="/studios" className={buttonVariants({ variant: 'primary' })}>
            Back to AI Studios
          </Link>
        </div>
      </AgencyShell>
    );
  }

  return (
    <AgencyShell
      breadcrumbs={[
        { label: 'AI Studios', href: '/studios' },
        { label: studio.name },
      ]}
    >
      <StudioWorkspaceDispatcher slug={studio.slug} />
    </AgencyShell>
  );
}
