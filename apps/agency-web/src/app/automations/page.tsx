import { redirect } from 'next/navigation';

export default function LegacyAutomationsRedirectPage() {
  redirect('/tasks');
}
