import { redirect } from 'next/navigation';

export default function LegacyAuditLogsRedirectPage() {
  redirect('/activity');
}
