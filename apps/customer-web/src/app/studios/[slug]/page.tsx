'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { StudioWorkspaceDispatcher, getStudioBySlug } from '@aeo-nexus/ui';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export default function StudioWorkspacePage() {
  const params = useParams();
  const slug = params?.slug as string;

  const studio = slug ? getStudioBySlug(slug) : undefined;

  return (
    <CustomerShell>
      {studio ? (
        <StudioWorkspaceDispatcher slug={slug} />
      ) : (
        <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-[#D9534F] mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#17212B]">Studio Not Found</h2>
          <p className="text-sm text-[#667085]">
            The studio <code className="px-1.5 py-0.5 rounded bg-[#FAFBFA] border border-[#E6EBE9] text-[#17212B] font-mono">{slug}</code> is not currently registered in the AEO Nexus catalog.
          </p>
          <div className="pt-2">
            <Link
              href="/studios"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#087F75] hover:bg-[#06635B] text-white text-xs font-semibold rounded-xl transition shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Studios Directory</span>
            </Link>
          </div>
        </div>
      )}
    </CustomerShell>
  );
}
