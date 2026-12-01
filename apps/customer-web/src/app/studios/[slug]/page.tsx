'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { StudioWorkspaceDispatcher, buttonVariants, getStudioBySlug } from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { useCustomerPreview } from '../../../context/customer-preview-context';

export default function StudioWorkspacePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const studio = slug ? getStudioBySlug(slug) : undefined;
  const { recordStudioVisit } = useCustomerPreview();

  React.useEffect(() => {
    if (studio) {
      recordStudioVisit(studio.slug);
    }
  }, [studio, recordStudioVisit]);

  return (
    <CustomerShell fullBleed={Boolean(studio)}>
      {studio ? (
        <StudioWorkspaceDispatcher slug={slug} />
      ) : (
        <div className="max-w-xl mx-auto py-16 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-nexus-danger-muted text-nexus-danger flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-nexus-text">Studio Not Found</h1>
          <p className="text-sm text-nexus-muted">
            The studio{' '}
            <code className="px-1.5 py-0.5 rounded bg-nexus-surface border border-nexus-border text-nexus-text font-mono text-xs">
              {slug || 'unknown'}
            </code>{' '}
            is not in the canonical 28-studio registry.
          </p>
          <div className="pt-2">
            <Link href="/studios" className={buttonVariants({ variant: 'primary', size: 'md' })}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to AI Studios Directory</span>
            </Link>
          </div>
        </div>
      )}
    </CustomerShell>
  );
}
