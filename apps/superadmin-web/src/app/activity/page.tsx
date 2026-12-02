'use client';

import * as React from 'react';
import {
  Badge,
  Card,
  CardContent,
  DataTable,
  DataTableColumn,
  EmptyState,
  Notification,
  Select,
  SkeletonTable,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { PlatformActivityRecord } from '../../fixtures/superadmin-fixtures';
import { ActivityIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminActivityPage() {
  const { viewMode, setViewMode, activityRecords } = useSuperAdminPreview();

  const [domainFilter, setDomainFilter] = React.useState<'ALL' | PlatformActivityRecord['domain']>(
    'ALL',
  );
  const [outcomeFilter, setOutcomeFilter] = React.useState<
    'ALL' | PlatformActivityRecord['outcome']
  >('ALL');

  const filtered = React.useMemo(
    () =>
      activityRecords.filter((rec) => {
        if (domainFilter !== 'ALL' && rec.domain !== domainFilter) return false;
        if (outcomeFilter !== 'ALL' && rec.outcome !== outcomeFilter) return false;
        return true;
      }),
    [activityRecords, domainFilter, outcomeFilter],
  );

  const columns: DataTableColumn<PlatformActivityRecord>[] = [
    {
      key: 'actor',
      header: 'Actor & Tier',
      sortable: true,
      sortValue: (r) => r.actor,
      render: (r) => (
        <div>
          <p className="font-semibold text-nexus-text">{r.actor}</p>
          <p className="text-xs text-nexus-muted">{r.actorTier}</p>
        </div>
      ),
    },
    {
      key: 'action',
      header: 'Action & Target',
      sortable: true,
      sortValue: (r) => r.action,
      render: (r) => (
        <div>
          <p className="text-sm text-nexus-text">{r.action}</p>
          <p className="text-xs font-mono text-nexus-muted">{r.target}</p>
        </div>
      ),
    },
    {
      key: 'domain',
      header: 'Domain',
      sortable: true,
      sortValue: (r) => r.domain,
      render: (r) => (
        <Badge variant="outline" size="sm">
          {r.domain}
        </Badge>
      ),
    },
    {
      key: 'outcome',
      header: 'Outcome',
      sortable: true,
      sortValue: (r) => r.outcome,
      render: (r) => (
        <Badge
          variant={
            r.outcome === 'SUCCESS' ? 'success' : r.outcome === 'WARNING' ? 'warning' : 'danger'
          }
          size="sm"
        >
          {r.outcome}
        </Badge>
      ),
    },
    {
      key: 'timestamp',
      header: 'Timestamp',
      sortable: true,
      sortValue: (r) => r.timestamp,
      render: (r) => <span className="text-xs font-mono text-nexus-muted">{r.timestamp}</span>,
    },
  ];

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Platform Activity & Audit' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Platform Activity &amp; Audit Directory
            </h1>
            <Badge variant="outline" size="sm">
              Read-Only Fixture Log
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            Cross-platform audit trail displaying actor, target, action, timestamp, and outcome
            across governance domains.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Activity & Audit" />

        <Notification
          variant="warning"
          title="Read-Only Fixture Audit Records — Local UI Actions Not Persisted Here"
        >
          Preview UI interactions across this portal are strictly ephemeral and are{' '}
          <strong>never</strong> written as permanent security audit entries. Immutable audit
          logging connects after backend integration.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={6} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated audit log stream unavailable">
            Preview of the error notice when platform activity records cannot be retrieved.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={ActivityIcon}
            title="No platform activity records found"
            description="Cross-platform audit events will populate here once backend logging connects."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <Card>
              <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Select
                  label="Governance Domain"
                  value={domainFilter}
                  onChange={(e) =>
                    setDomainFilter(e.target.value as 'ALL' | PlatformActivityRecord['domain'])
                  }
                  options={[
                    { value: 'ALL', label: 'All Domains' },
                    { value: 'tenant', label: 'Tenant' },
                    { value: 'user', label: 'User' },
                    { value: 'agency', label: 'Agency' },
                    { value: 'studio', label: 'Studio' },
                    { value: 'flag', label: 'Feature Flag' },
                    { value: 'security', label: 'Security' },
                    { value: 'billing', label: 'Commercial / Billing' },
                  ]}
                />
                <Select
                  label="Outcome"
                  value={outcomeFilter}
                  onChange={(e) =>
                    setOutcomeFilter(e.target.value as 'ALL' | PlatformActivityRecord['outcome'])
                  }
                  options={[
                    { value: 'ALL', label: 'All Outcomes' },
                    { value: 'SUCCESS', label: 'Success' },
                    { value: 'WARNING', label: 'Warning' },
                    { value: 'DENIED', label: 'Denied' },
                  ]}
                />
              </CardContent>
            </Card>

            <DataTable
              data={filtered}
              columns={columns}
              getRowKey={(r) => r.id}
              searchable
              searchPlaceholder="Search activity by actor, action, or target..."
              pageSize={10}
            />
          </>
        )}
      </div>
    </SuperAdminShell>
  );
}
