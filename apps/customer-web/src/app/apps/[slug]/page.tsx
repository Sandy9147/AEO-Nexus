import { notFound, redirect } from 'next/navigation';
import { getStudioBySlug } from '@aeo-nexus/ui';

export default function LegacyAppDetailRedirectPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: Record<string, string | string[] | undefined>;
}) {
  const studio = getStudioBySlug(params.slug);
  if (!studio) {
    notFound();
  }

  const nextParams = new URLSearchParams();
  if (searchParams) {
    for (const [key, raw] of Object.entries(searchParams)) {
      if (!/^[a-zA-Z0-9_-]{1,32}$/.test(key)) continue;
      const val = typeof raw === 'string' ? raw.trim() : Array.isArray(raw) ? raw[0]?.trim() : '';
      if (val) {
        nextParams.set(key, val);
      }
    }
  }

  const qs = nextParams.toString();
  redirect(qs ? `${studio.route}?${qs}` : studio.route);
}
