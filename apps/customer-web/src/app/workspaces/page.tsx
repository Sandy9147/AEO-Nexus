'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Building2, CheckCircle2, Plus, Users } from 'lucide-react';
import { Badge, Card, CardContent, buttonVariants, useToast } from '@aeo-nexus/ui';
import { AuthPreviewShell } from '../../components/auth/auth-preview-shell';
import { useCustomerPreview } from '../../context/customer-preview-context';

export default function WorkspacesPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { workspaces, activeWorkspace, switchWorkspace } = useCustomerPreview();

  const handleSelectWorkspace = (id: string, name: string) => {
    switchWorkspace(id);
    toast({
      variant: 'success',
      title: `Switched to ${name} (Preview)`,
      description: 'Active workspace updated in local React state.',
    });
    router.push('/dashboard');
  };

  return (
    <AuthPreviewShell
      badge="Workspace Picker Preview"
      title="Select a workspace"
      subtitle="Switch between isolated customer workspaces or launch guided onboarding for a new team."
      endpointNote="GET /workspaces"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workspaces.map((ws) => {
            const isCurrent = ws.id === activeWorkspace.id;
            return (
              <Card
                key={ws.id}
                className={
                  isCurrent
                    ? 'border-nexus-primary ring-1 ring-nexus-primary/20'
                    : 'hover:border-nexus-primary/40 transition-colors'
                }
              >
                <CardContent className="p-5 flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-nexus-light-teal text-nexus-primary flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {isCurrent && (
                          <Badge variant="primary" size="sm">
                            Active
                          </Badge>
                        )}
                        <Badge variant="outline" size="sm">
                          {ws.role.replace('WORKSPACE_', '')}
                        </Badge>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base font-semibold text-nexus-text">{ws.name}</h2>
                      <p className="text-xs text-nexus-muted mt-0.5">{ws.industry}</p>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-nexus-muted pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                        {ws.memberCount} members
                      </span>
                      <span>• {ws.planLabel}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectWorkspace(ws.id, ws.name)}
                    className={buttonVariants({
                      variant: isCurrent ? 'primary' : 'outline',
                      size: 'sm',
                      className: 'w-full',
                    })}
                  >
                    {isCurrent ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Continue in Workspace
                      </>
                    ) : (
                      <>
                        Open Workspace <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-nexus-text">Setting up a new workspace?</p>
              <p className="text-xs text-nexus-muted">
                Walk through business profile, strategic goals, and brand identity setup.
              </p>
            </div>
            <Link
              href="/onboarding"
              className={buttonVariants({ variant: 'secondary', size: 'sm' })}
            >
              <Plus className="w-4 h-4" /> Start Onboarding Preview
            </Link>
          </CardContent>
        </Card>
      </div>
    </AuthPreviewShell>
  );
}
