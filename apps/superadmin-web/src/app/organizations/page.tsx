import { redirect } from 'next/navigation';

export default function LegacyOrganizationsRedirectPage() {
  redirect('/tenants');
}
