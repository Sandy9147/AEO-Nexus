'use client';

import * as React from 'react';
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Notification,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  useToast,
} from '@aeo-nexus/ui';
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { AUTHORITY_COMPARISON_MATRIX } from '../../fixtures/superadmin-fixtures';

export default function SuperAdminSecurityPage() {
  const { securityEvents, platformConfig, updatePlatformConfig } = useSuperAdminPreview();
  const { toast } = useToast();

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Security & Access Overview' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
              Security &amp; Access Overview
            </h1>
            <Badge variant="primary" size="sm">
              Tier-0 Governance Model
            </Badge>
          </div>
          <p className="text-sm text-nexus-muted">
            Authority boundary matrix distinguishing Superadmin from Admin and Agency roles,
            session &amp; MFA policies, and read-only fixture security events.
          </p>
        </div>

        <Notification
          variant="warning"
          title="Read-Only Security Preview — Real Enforcement Requires Backend Integration"
        >
          Actual RBAC guard enforcement, FIDO2/TOTP MFA verification, session token revocation, and
          cryptographically immutable security audit logs are enforced exclusively on the backend
          API once integrated. Toggles below are UI previews only.
        </Notification>

        {/* Authority Comparison Matrix */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Platform Authority Matrix (Superadmin vs. Admin vs. Agency)
            </CardTitle>
            <CardDescription>
              Explicit separation of Tier-0 root authority from standard Admin operations and Agency
              partner portals.
            </CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Platform Capability</TableHead>
                  <TableHead>Superadmin (Tier-0)</TableHead>
                  <TableHead>Platform Admin</TableHead>
                  <TableHead>Agency Portal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {AUTHORITY_COMPARISON_MATRIX.map((row) => (
                  <TableRow key={row.capability}>
                    <TableCell className="font-medium text-nexus-text">{row.capability}</TableCell>
                    <TableCell>
                      <Badge variant="primary" size="sm">
                        {row.superadmin}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-nexus-text-secondary">{row.admin}</TableCell>
                    <TableCell className="text-xs text-nexus-muted">{row.agency}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Session & MFA Policy Previews */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-base">Session &amp; MFA Policy Blueprint</CardTitle>
              <CardDescription>
                Target security controls for Tier-0 operators upon backend connection.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Switch
                label="Require Hardware MFA (FIDO2 / TOTP) for Operators (Preview)"
                description="UI policy preview only — does not enforce authentication in F6."
                checked={platformConfig.requireMfaForOperatorsPreview}
                onCheckedChange={(checked) => {
                  updatePlatformConfig({ requireMfaForOperatorsPreview: checked });
                  toast({ variant: 'info', title: 'MFA policy preview updated locally' });
                }}
              />
              <div className="space-y-2 text-xs text-nexus-muted border-t border-nexus-border pt-3">
                <p>
                  <strong className="text-nexus-text">Idle Timeout Policy (Target):</strong> 15
                  minutes for Tier-0 Superadmin sessions; automatic re-authentication prompt.
                </p>
                <p>
                  <strong className="text-nexus-text">Token Storage Rule:</strong> HttpOnly
                  SameSite cookies / short-lived server-validated sessions (zero browser token
                  writes in frontend-only stages).
                </p>
                <p>
                  <strong className="text-nexus-text">Tenant Isolation Guarantee:</strong> Superadmin
                  views display governance metadata only, not customer private workspace payloads.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-7">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">
                  Read-Only Security Events &amp; Access History (Fixtures)
                </CardTitle>
                <Badge variant="outline" size="sm">
                  Immutable Preview Fixtures
                </Badge>
              </div>
              <CardDescription>
                Deterministic fixture events demonstrating blocked role escalations and MFA step-up
                challenges.
              </CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-nexus-border">
              {securityEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          ev.severity === 'HIGH'
                            ? 'danger'
                            : ev.severity === 'WARNING'
                              ? 'warning'
                              : 'outline'
                        }
                        size="sm"
                      >
                        {ev.severity}
                      </Badge>
                      <span className="text-sm font-medium text-nexus-text">{ev.eventType}</span>
                    </div>
                    <p className="text-xs text-nexus-muted">
                      Actor: <span className="font-mono">{ev.actor}</span> • Source:{' '}
                      {ev.sourceIpSample} • Scope: {ev.scope}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant={
                        ev.outcome === 'BLOCKED'
                          ? 'danger'
                          : ev.outcome === 'CHALLENGED'
                            ? 'warning'
                            : 'success'
                      }
                      size="sm"
                    >
                      {ev.outcome}
                    </Badge>
                    <span className="text-xs text-nexus-muted">{ev.timestamp}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </SuperAdminShell>
  );
}
