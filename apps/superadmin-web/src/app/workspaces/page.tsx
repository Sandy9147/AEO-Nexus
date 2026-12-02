import { redirect } from 'next/navigation';

export default function LegacyWorkspacesRedirectPage() {
  redirect('/tenants');
}
