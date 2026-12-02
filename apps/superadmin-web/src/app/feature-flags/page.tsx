'use client';

import * as React from 'react';
import {
  AlertDialog,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Notification,
  SkeletonTable,
  Switch,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { SuperAdminPreviewStateBar } from '../../components/common/preview-state-bar';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { FeatureFlagEnv, SuperAdminFeatureFlag } from '../../fixtures/superadmin-fixtures';
import { FlagIcon, SearchIcon } from '../../components/common/superadmin-icons';

export default function SuperAdminFeatureFlagsPage() {
  const {
    viewMode,
    setViewMode,
    featureFlags,
    toggleFeatureFlag,
    updateFeatureFlagRollout,
    toggleFlagTenantOverride,
  } = useSuperAdminPreview();
  const { toast } = useToast();

  const [query, setQuery] = React.useState('');
  const [envFilter, setEnvFilter] = React.useState<'ALL' | FeatureFlagEnv>('ALL');
  const [pendingToggle, setPendingToggle] = React.useState<{
    flag: SuperAdminFeatureFlag;
    nextEnabled: boolean;
  } | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return featureFlags.filter((f) => {
      if (envFilter !== 'ALL' && f.environment !== envFilter) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.key.toLowerCase().includes(q) ||
        f.ownerTeam.toLowerCase().includes(q)
      );
    });
  }, [featureFlags, query, envFilter]);

  const handleToggleRequest = (flag: SuperAdminFeatureFlag, nextEnabled: boolean) => {
    if (flag.consequential) {
      setPendingToggle({ flag, nextEnabled });
      return;
    }
    toggleFeatureFlag(flag.id, nextEnabled);
    toast({
      variant: 'info',
      title: `${flag.key} ${nextEnabled ? 'enabled' : 'disabled'} in local preview`,
    });
  };

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Feature Flags & Rollouts' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Global Feature Flags &amp; Rollouts
            </h1>
            <Badge variant="primary" size="sm">
              Tier-0 Root Rollout Control (Preview)
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            Preview global feature flags, rollout percentages, environment scopes, and
            tenant-specific overrides. All changes stay in memory and reset on reload.
          </p>
        </div>

        <SuperAdminPreviewStateBar label="Feature Flags" />

        <Notification variant="info" title="Local Rollout Preview Only — Resets on Reload">
          Consequential flags require confirmation before toggling. Changes update React state only
          and do not alter live production traffic or distributed flag stores.
        </Notification>

        {viewMode === 'loading' ? (
          <SkeletonTable rows={5} />
        ) : viewMode === 'error' ? (
          <Notification variant="danger" title="Simulated feature flag store unavailable">
            Preview of the error state when platform rollout definitions cannot be fetched.
          </Notification>
        ) : viewMode === 'empty' ? (
          <EmptyState
            icon={FlagIcon}
            title="No feature flags defined"
            description="Platform-wide rollout flags and tenant targeting rules will appear here."
            actionLabel="Restore Populated Preview"
            onAction={() => setViewMode('populated')}
          />
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="w-full md:max-w-sm">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by flag name, key, or team..."
                  aria-label="Search feature flags"
                  leftIcon={<SearchIcon className="w-4 h-4" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter flags by environment">
                {(['ALL', 'Production Preview', 'Staging Preview', 'Canary'] as const).map(
                  (env) => {
                    const active = envFilter === env;
                    return (
                      <button
                        key={env}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setEnvFilter(env)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                          active
                            ? 'bg-nexus-primary text-white border-nexus-primary'
                            : 'bg-nexus-surface text-nexus-text-secondary border-nexus-border hover:bg-nexus-surface-hover'
                        }`}
                      >
                        {env === 'ALL' ? 'All Environments' : env}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <div className="space-y-4">
              {filtered.map((flag) => (
                <Card key={flag.id}>
                  <CardHeader className="pb-3">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <CardTitle className="text-base">{flag.name}</CardTitle>
                          <Badge variant="outline" size="sm">
                            {flag.environment}
                          </Badge>
                          {flag.consequential && (
                            <Badge variant="warning" size="sm">
                              Confirmation Required
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs font-mono text-nexus-primary">{flag.key}</p>
                        <CardDescription>{flag.description}</CardDescription>
                      </div>

                      <div className="shrink-0">
                        <Switch
                          label={flag.enabled ? 'Enabled (Preview)' : 'Disabled (Preview)'}
                          checked={flag.enabled}
                          onCheckedChange={(checked) => handleToggleRequest(flag, checked)}
                        />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4 pt-0">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 border-t border-nexus-border">
                      <div className="lg:col-span-6 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <label
                            htmlFor={`rollout-${flag.id}`}
                            className="font-medium text-nexus-text"
                          >
                            Rollout Percentage Preview
                          </label>
                          <span className="font-mono font-semibold text-nexus-primary">
                            {flag.rolloutPct}%
                          </span>
                        </div>
                        <input
                          id={`rollout-${flag.id}`}
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={flag.rolloutPct}
                          onChange={(e) =>
                            updateFeatureFlagRollout(flag.id, Number(e.target.value))
                          }
                          className="w-full accent-[#087F75]"
                        />
                        <p className="text-[11px] text-nexus-muted">
                          Owner: {flag.ownerTeam} • Updated: {flag.updatedAt}
                        </p>
                      </div>

                      <div className="lg:col-span-6 space-y-2">
                        <p className="text-xs font-medium text-nexus-text">
                          Tenant-Specific Rollout Overrides ({flag.tenantOverrides.length})
                        </p>
                        {flag.tenantOverrides.length === 0 ? (
                          <p className="text-xs text-nexus-muted">
                            No tenant-specific overrides configured — inherits global percentage.
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {flag.tenantOverrides.map((ov) => (
                              <button
                                key={ov.tenantId}
                                type="button"
                                onClick={() => {
                                  toggleFlagTenantOverride(flag.id, ov.tenantId);
                                  toast({
                                    variant: 'info',
                                    title: `Toggled ${ov.tenantName} override locally`,
                                  });
                                }}
                                className={`px-2.5 py-1 rounded-lg text-xs border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary ${
                                  ov.enabled
                                    ? 'bg-nexus-primary-muted border-nexus-primary text-nexus-primary font-medium'
                                    : 'bg-nexus-bg border-nexus-border text-nexus-muted'
                                }`}
                              >
                                {ov.tenantName}: {ov.enabled ? 'ON' : 'OFF'}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>

      <AlertDialog
        isOpen={Boolean(pendingToggle)}
        onClose={() => setPendingToggle(null)}
        variant="danger"
        title={`Confirm global flag change: ${pendingToggle?.flag.name ?? ''}?`}
        description={`This consequential Tier-0 flag will be ${
          pendingToggle?.nextEnabled ? 'enabled' : 'disabled'
        } in local React preview memory only. All preview changes reset on reload.`}
        confirmLabel="Apply Flag Preview"
        onConfirm={() => {
          if (!pendingToggle) return;
          toggleFeatureFlag(pendingToggle.flag.id, pendingToggle.nextEnabled);
          toast({
            variant: 'warning',
            title: `${pendingToggle.flag.key} updated in local preview`,
          });
          setPendingToggle(null);
        }}
      />
    </SuperAdminShell>
  );
}
