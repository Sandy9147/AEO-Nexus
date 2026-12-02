'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, BrandLogo, Button, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';

export default function SuperAdminErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-text flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6 text-center">
        <div className="flex justify-center">
          <BrandLogo subtitle="Superadmin Control Center" size="md" />
        </div>
        <Card>
          <CardContent className="p-8 space-y-4">
            <Badge variant="danger" size="sm">
              Preview Render Recovery
            </Badge>
            <h1 className="text-xl font-bold text-nexus-text">
              Something interrupted this superadmin view
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">
              {error.message || 'An unexpected UI preview error occurred in local React state.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button variant="primary" onClick={reset}>
                Retry View
              </Button>
              <Link href="/" className={buttonVariants({ variant: 'outline' })}>
                Platform Overview
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
