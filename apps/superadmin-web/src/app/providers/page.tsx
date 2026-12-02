import { redirect } from 'next/navigation';

export default function LegacyProvidersRedirectPage() {
  redirect('/configuration');
}
