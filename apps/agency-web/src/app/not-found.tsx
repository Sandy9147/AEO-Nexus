import Link from 'next/link';
import { Badge, BrandLogo, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';

export default function AgencyNotFoundPage() {
  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-text flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6 text-center">
        <div className="flex justify-center">
          <BrandLogo subtitle="Agency Portal" size="md" />
        </div>
        <Card>
          <CardContent className="p-8 space-y-4">
            <Badge variant="warning" size="sm">
              404 — Route Not Found
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              This agency workspace route does not exist
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">
              The client record, project, or agency page you requested is not available in the
              current frontend preview. Return to the Agency Overview or browse your managed client
              portfolios.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/" className={buttonVariants({ variant: 'primary' })}>
                Agency Overview
              </Link>
              <Link href="/clients" className={buttonVariants({ variant: 'outline' })}>
                Client Directory
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
