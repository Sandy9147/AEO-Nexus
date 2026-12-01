import { redirect } from 'next/navigation';
import { STUDIO_PILLARS, StudioPillar } from '@aeo-nexus/ui';

const LEGACY_CATEGORY_TO_PILLAR: Record<string, StudioPillar> = {
  Content: 'Creation',
  Marketing: 'Creation',
  Analytics: 'Intelligence & Research',
  'AI & Automation': 'Agents & Automation',
  Operations: 'Operations & Business OS',
  Commerce: 'Operations & Business OS',
};

function firstString(value: string | string[] | undefined): string | undefined {
  if (typeof value === 'string') return value.trim() || undefined;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0].trim() || undefined;
  return undefined;
}

export default function LegacyAppsRedirectPage({
  searchParams,
}: {
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const nextParams = new URLSearchParams();

  const rawPillar = firstString(searchParams?.pillar);
  const rawCategory = firstString(searchParams?.category);
  const rawQuery = firstString(searchParams?.q);
  const rawStatus = firstString(searchParams?.status);

  if (rawPillar && STUDIO_PILLARS.includes(rawPillar as StudioPillar)) {
    nextParams.set('pillar', rawPillar);
  } else if (rawCategory && rawCategory in LEGACY_CATEGORY_TO_PILLAR) {
    nextParams.set('pillar', LEGACY_CATEGORY_TO_PILLAR[rawCategory]);
  }

  if (rawQuery) {
    nextParams.set('q', rawQuery);
  }

  if (rawStatus === 'preview' || rawStatus === 'planned') {
    nextParams.set('status', rawStatus);
  }

  const qs = nextParams.toString();
  redirect(qs ? `/studios?${qs}` : '/studios');
}
