import { notFound, redirect } from 'next/navigation';
import { getStudioBySlug } from '@aeo-nexus/ui';

const LEGACY_APP_SLUG_MAP: Record<string, string> = {
  'business-profile': 'business-os',
  'brand-identity': 'business-os',
  'team-hub': 'business-os',
  'security-hub': 'business-os',
  'ai-business-agent': 'ai-agents',
  'aeo-optimizer': 'seo-aeo',
  'content-studio': 'ai-writing',
  'workflow-automation': 'automation',
};

export default function LegacyAppDetailRedirect({ params }: { params: { slug: string } }) {
  const mappedSlug = LEGACY_APP_SLUG_MAP[params.slug] ?? params.slug;
  const studio = getStudioBySlug(mappedSlug);
  if (!studio) {
    notFound();
  }
  redirect(studio.route);
}
