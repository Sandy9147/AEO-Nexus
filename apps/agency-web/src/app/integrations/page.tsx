import { redirect } from 'next/navigation';

export default function LegacyIntegrationsRedirectPage() {
  redirect('/settings');
}
