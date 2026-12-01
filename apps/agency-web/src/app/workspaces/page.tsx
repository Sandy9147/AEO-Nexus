'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Badge,
  Button,
  Card,
  CardContent,
  Notification,
  Progress,
  buttonVariants,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { useAgencyPreview } from '../../context/agency-preview-context';
import { ShieldIcon } from '../../components/common/agency-icons';

export default function AgencyWorkspacesPage() {
  const { toast } = useToast();
  const { clients, selectedClientId, setSelectedClientId } = useAgencyPreview();

  return (
    <AgencyShell breadcrumbs={[{ label: 'Client Workspaces' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Isolated Client Workspaces
          </h1>
          <p className="text-sm text-nexus-muted">
            Switch active client workspace context and inspect row-level isolation policies and
            studio entitlements.
          </p>
        </div>

        <Notification variant="info" title="Multi-Tenant Isolation Architecture (Preview)">
          In production, each client workspace enforces strict tenant isolation and scoped RBAC.
          Switching workspace context below filters local Agency Portal views without calling any
          backend session endpoint.
        </Notification>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {clients.map((client) => {
            const focused = selectedClientId === client.id;
            return (
              <Card
                key={client.id}
                className={
                  focused
                    ? 'border-nexus-primary ring-1 ring-nexus-primary/20 flex flex-col justify-between'
                    : 'flex flex-col justify-between'
                }
              >
                <CardContent className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-base font-semibold text-nexus-text">{client.name}</h2>
                        <p className="text-xs font-mono text-nexus-muted">/{client.slug}</p>
                      </div>
                      {focused && (
                        <Badge variant="primary" size="sm">
                          Focused
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-nexus-text-secondary">
                      <ShieldIcon className="w-4 h-4 text-nexus-primary shrink-0" />
                      <span>{client.isolationMode}</span>
                    </div>

                    <Progress
                      value={client.illustrativeCreditsUsed}
                      max={client.illustrativeCreditsCap}
                      label="Illustrative Monthly Quota"
                      showValue
                    />

                    <p className="text-xs text-nexus-muted">
                      {client.workspaceCount} workspace(s) • {client.studioSlugs.length} studios
                      enabled
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-nexus-border">
                    <Button
                      variant={focused ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => {
                        setSelectedClientId(focused ? 'ALL' : client.id);
                        toast({
                          variant: 'success',
                          title: focused
                            ? 'Showing all managed clients'
                            : `Focused on ${client.name}`,
                        });
                      }}
                    >
                      {focused ? 'Clear Focus' : 'Set Active Context'}
                    </Button>
                    <Link
                      href={`/clients/${client.id}`}
                      className={buttonVariants({ variant: 'outline', size: 'sm' })}
                    >
                      Details
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AgencyShell>
  );
}
