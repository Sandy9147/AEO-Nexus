import { redirect } from 'next/navigation';

export default function LegacyAssetsKnowledgeDocRedirect({
  params,
}: {
  params: { documentId: string };
}) {
  redirect(`/knowledge/${params.documentId}`);
}
