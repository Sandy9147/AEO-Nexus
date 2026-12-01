import { redirect } from 'next/navigation';

export default function LegacyModerationRedirectPage() {
  redirect('/content');
}
