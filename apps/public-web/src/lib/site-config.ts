export const SITE_CONFIG = {
  name: 'AEO Nexus',
  tagline: 'Unified AI Business Operating System',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  portals: {
    customer: process.env.NEXT_PUBLIC_CUSTOMER_URL || 'http://localhost:3001',
    agency: process.env.NEXT_PUBLIC_AGENCY_URL || 'http://localhost:3002',
    admin: process.env.NEXT_PUBLIC_ADMIN_URL || 'http://localhost:3003',
    superadmin: process.env.NEXT_PUBLIC_SUPERADMIN_URL || 'http://localhost:3004',
  },
} as const;
