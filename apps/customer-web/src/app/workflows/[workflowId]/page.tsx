'use client';

import * as React from 'react';
import Link from 'next/link';
import { Workflow as WorkflowIcon } from 'lucide-react';
import { EmptyState, buttonVariants } from '@aeo-nexus/ui';
import { CustomerShell } from '../../../components/layout/customer-shell';
import { WorkflowEditorClient } from '../../../components/workflows/workflow-editor-client';
import { useCustomerPreview } from '../../../context/customer-preview-context';

export default function WorkflowDetailPage({
  params,
}: {
  params: { workflowId: string };
}) {
  const { workflows } = useCustomerPreview();
  const workflow = workflows.find((w) => w.id === params.workflowId);

  if (!workflow) {
    return (
      <CustomerShell
        breadcrumbs={[
          { label: 'Workflows', href: '/workflows' },
          { label: 'Not Found' },
        ]}
      >
        <div className="py-12">
          <EmptyState
            icon={WorkflowIcon}
            title="Workflow blueprint not found"
            description="This workflow ID is not in the current local preview dataset. Return to Workflows or create a new blueprint."
          />
          <div className="mt-4 flex justify-center gap-2">
            <Link href="/workflows" className={buttonVariants({ variant: 'outline' })}>
              Back to Workflows
            </Link>
            <Link href="/workflows/new" className={buttonVariants({ variant: 'primary' })}>
              Create Workflow
            </Link>
          </div>
        </div>
      </CustomerShell>
    );
  }

  return <WorkflowEditorClient mode="edit" workflow={workflow} />;
}
