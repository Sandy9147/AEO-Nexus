import Link from 'next/link';
import { Badge, BrandLogo, Card, CardContent, buttonVariants } from '@aeo-nexus/ui';

export default function SuperAdminNotFoundPage() {
  return (
    <div className="min-h-screen bg-nexus-bg text-nexus-text flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-6 text-center">
        <div className="flex justify-center">
          <BrandLogo subtitle="Superadmin Control Center" size="md" />
        </div>
        <Card>
          <CardContent className="p-8 space-y-4">
            <Badge variant="warning" size="sm">
              404 — Control Route Not Found
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              This superadmin route does not exist
            </h1>
            <p className="text-sm text-nexus-muted leading-relaxed">
              The platform governance view or root record you requested is not available in the
              current frontend preview. Return to the Platform Overview or open the Tenant Directory.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/" className={buttonVariants({ variant: 'primary' })}>
                Platform Overview
              </Link>
              <Link href="/tenants" className={buttonVariants({ variant: 'outline' })}>
                Tenant Directory
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
