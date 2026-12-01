import type { MetadataRoute } from 'next';
import { ALL_STUDIOS } from '@aeo-nexus/ui';
import { SITE_CONFIG } from '../lib/site-config';
import { SAMPLE_RESOURCES, SOLUTION_BLUEPRINTS } from '../fixtures/public-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/platform',
    '/features',
    '/why-aeo-nexus',
    '/studios',
    '/solutions',
    '/agency',
    '/pricing',
    '/resources',
    '/blog',
    '/docs',
    '/faq',
    '/support',
    '/contact',
    '/security',
    '/legal/privacy',
    '/legal/terms',
    '/legal/cookies',
    '/login',
    '/register',
  ];

  const studioRoutes = ALL_STUDIOS.map((s) => s.route);
  const solutionRoutes = SOLUTION_BLUEPRINTS.map((s) => `/solutions/${s.slug}`);
  const resourceRoutes = SAMPLE_RESOURCES.map((r) => `/resources/${r.slug}`);
  const blogRoutes = SAMPLE_RESOURCES.map((r) => `/blog/${r.slug}`);

  return [
    ...staticRoutes,
    ...studioRoutes,
    ...solutionRoutes,
    ...resourceRoutes,
    ...blogRoutes,
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/studios' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/studios' || route === '/platform' ? 0.9 : 0.7,
  }));
}
