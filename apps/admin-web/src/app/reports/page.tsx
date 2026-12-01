import { redirect } from 'next/navigation';

export default function LegacyReportsRedirectPage() {
  redirect('/activity');
}
