'use client';

import * as React from 'react';
import Link from 'next/link';
import { Badge, Button, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';

export default function AgencyErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-text flex flex-col items-center justify-center p-6">
      <Card className="w-full max-w-lg">
        <CardContent className="p-8 text-center space-y-4">
          <Badge variant="danger" size="sm">
            Recoverable Preview Error
          </Badge>
          <h1 className="text-xl font-bold tracking-tight text-nexus-text">
            Something went wrong while rendering this view
          </h1>
          <p className="text-sm text-nexus-muted leading-relaxed">
            {error.message || 'An unexpected UI error occurred in the local Agency Portal preview.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button variant="primary" onClick={reset}>
              Try Again
            </Button>
            <Link href="/" className={buttonVariants({ variant: 'outline' })}>
              Return to Overview
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
