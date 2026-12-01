import Link from 'next/link';
import { Badge, BrandLogo, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';

export default function AdminNotFoundPage() {
  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-text flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6 text-center">
        <div className="flex justify-center">
          <BrandLogo subtitle="Admin Portal" size="md" />
        </div>
        <Card>
          <CardContent className="p-8 space-y-4">
            <Badge variant="warning" size="sm">
              404 — Route Not Found
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              This admin console route does not exist
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">
              The record or governance view you requested is not available in the current frontend
              preview. Return to the Admin Dashboard or open the Customer Directory.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/" className={buttonVariants({ variant: 'primary' })}>
                Admin Dashboard
              </Link>
              <Link href="/customers" className={buttonVariants({ variant: 'outline' })}>
                Customer Directory
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
