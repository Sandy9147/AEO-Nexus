'use client';

import * as React from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Notification,
  Select,
  Switch,
  Tabs,
  ThemeToggle,
  useToast,
} from '@aeo-nexus/ui';
import { AdminShell } from '../../components/layout/admin-shell';
import { useAdminPreview } from '../../context/admin-preview-context';

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const {
    systemSettings,
    updateSystemSettings,
    featureFlags,
    updateFeatureFlags,
  } = useAdminPreview();

  const [tab, setTab] = React.useState('general');
  const [platformName, setPlatformName] = React.useState(systemSettings.platformName);
  const [supportEmail, setSupportEmail] = React.useState(systemSettings.supportEmail);
  const [defaultRegion, setDefaultRegion] = React.useState(systemSettings.defaultRegion);
  const [maintenanceBanner, setMaintenanceBanner] = React.useState(
    systemSettings.maintenanceNoticeBanner,
  );

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    if (!platformName.trim()) {
      toast({ variant: 'warning', title: 'Platform name is required' });
      return;
    }
    updateSystemSettings({
      platformName: platformName.trim(),
      supportEmail: supportEmail.trim(),
      defaultRegion,
      maintenanceNoticeBanner: maintenanceBanner.trim(),
    });
    toast({
      variant: 'success',
      title: 'System settings saved locally',
      description: 'Preview state only — no backend configuration was modified.',
    });
  };

  const generalTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">General Platform Configuration (Preview)</CardTitle>
        <CardDescription>
          Manage global display identity, default region metadata, and maintenance notice text.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSaveGeneral} className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Platform Display Name"
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              required
            />
            <Input
              label="Primary Support Email"
              type="email"
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
            />
          </div>
          <Select
            label="Default Tenant Region"
            value={defaultRegion}
            onChange={(e) => setDefaultRegion(e.target.value)}
            options={[
              { value: 'US-East (Primary Preview)', label: 'US-East (Primary Preview)' },
              { value: 'US-West (Preview)', label: 'US-West (Preview)' },
              { value: 'EU-Central (Preview)', label: 'EU-Central (Preview)' },
              { value: 'APAC-Singapore (Preview)', label: 'APAC-Singapore (Preview)' },
            ]}
          />
          <Input
            label="Maintenance Notice Text (Preview)"
            placeholder="Optional notice displayed when the Maintenance Banner flag is toggled on"
            value={maintenanceBanner}
            onChange={(e) => setMaintenanceBanner(e.target.value)}
          />
          <div className="flex justify-end">
            <Button type="submit" variant="primary">
              Save General Preview
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );

  const brandingTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Branding &amp; Appearance</CardTitle>
        <CardDescription>
          Toggle Light, Dark, and System themes using shared AEO Nexus semantic color tokens.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 max-w-2xl">
        <ThemeToggle variant="segmented" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {[
            { name: 'Primary Teal', hex: '#087F75', cls: 'bg-nexus-primary' },
            { name: 'Warm Canvas', hex: '#FAFBFA', cls: 'bg-nexus-bg border border-nexus-border' },
            { name: 'Soft Mint', hex: '#DCEFE9', cls: 'bg-nexus-light-teal border border-nexus-border' },
            { name: 'Accent Blue', hex: '#3B82F6', cls: 'bg-nexus-accent' },
          ].map((sw) => (
            <div key={sw.name} className="rounded-xl border border-nexus-border p-3 space-y-2">
              <div className={`h-8 rounded-lg ${sw.cls}`} aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-nexus-text">{sw.name}</p>
                <p className="text-[11px] font-mono text-nexus-muted">{sw.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const flagsTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Feature Flag Previews (Local State Only)</CardTitle>
        <CardDescription>
          Toggle platform rollout flags locally; toggling the maintenance banner updates the top bar
          immediately.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 max-w-2xl">
        <Switch
          label="Self-serve registration preview"
          description="Allow public website visitors to test client-side signup validation."
          checked={featureFlags.selfServeRegistrationPreview}
          onCheckedChange={(checked) => {
            updateFeatureFlags({ selfServeRegistrationPreview: checked });
            toast({ variant: 'info', title: 'Feature flag updated locally' });
          }}
        />
        <Switch
          label="Agency Partner Portal access preview"
          description="Expose multi-client agency workspace previews across approved cohorts."
          checked={featureFlags.agencyPartnerPortalPreview}
          onCheckedChange={(checked) => {
            updateFeatureFlags({ agencyPartnerPortalPreview: checked });
            toast({ variant: 'info', title: 'Feature flag updated locally' });
          }}
        />
        <Switch
          label="Show planned roadmap studios in catalog"
          description="Display all 28 studios with honest MVP Preview vs Roadmap badges."
          checked={featureFlags.studioRoadmapVisibility}
          onCheckedChange={(checked) => {
            updateFeatureFlags({ studioRoadmapVisibility: checked });
            toast({ variant: 'info', title: 'Feature flag updated locally' });
          }}
        />
        <Switch
          label="Enforce manager approval gates by default"
          description="Require WORKSPACE_MANAGER+ review on external workflow mutations."
          checked={featureFlags.managerApprovalGatesDefault}
          onCheckedChange={(checked) => {
            updateFeatureFlags({ managerApprovalGatesDefault: checked });
            toast({ variant: 'info', title: 'Feature flag updated locally' });
          }}
        />
        <Switch
          label="Display maintenance notice banner (Preview)"
          description="Renders a live preview banner at the top of the Admin Portal."
          checked={featureFlags.strictMaintenanceBanner}
          onCheckedChange={(checked) => {
            updateFeatureFlags({ strictMaintenanceBanner: checked });
            toast({
              variant: checked ? 'warning' : 'info',
              title: checked ? 'Maintenance banner preview enabled' : 'Maintenance banner hidden',
            });
          }}
        />
      </CardContent>
    </Card>
  );

  const integrationsTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Email &amp; External Service Integrations</CardTitle>
        <CardDescription>
          All external providers are explicitly disconnected during Stage F5 frontend preview. No
          secrets or API keys are stored or accepted here.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 max-w-3xl">
        <Notification variant="warning" title="External Integrations Not Connected">
          Credentials, webhook signing keys, and provider tokens are intentionally omitted from the
          frontend. Provider integrations are managed server-side during backend stages.
        </Notification>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              name: 'Transactional Email (SMTP / Resend)',
              purpose: 'Verification codes, password recovery, and partner invitations',
            },
            {
              name: 'Stripe Billing & Customer Portal',
              purpose: 'Commercial subscriptions, credit top-ups, and PDF invoices',
            },
            {
              name: 'Cloudflare R2 Object Storage',
              purpose: 'Presigned customer & agency asset storage buckets',
            },
            {
              name: 'AI Model Providers (Gemini / Multi-LLM)',
              purpose: 'Server-side AI studio orchestration and streaming workers',
            },
          ].map((provider) => (
            <div
              key={provider.name}
              className="rounded-xl border border-nexus-border bg-nexus-bg p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-nexus-text">{provider.name}</p>
                <Badge variant="outline" size="sm">
                  Not Connected
                </Badge>
              </div>
              <p className="text-xs text-nexus-muted leading-relaxed">{provider.purpose}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <AdminShell breadcrumbs={[{ label: 'System Settings' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">System Settings</h1>
          <p className="text-sm text-nexus-muted">
            Configure general platform metadata, theme tokens, local feature flags, and inspect
            deferred integration statuses.
          </p>
        </div>

        <Tabs
          ariaLabel="System settings sections"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'general', label: 'General', content: generalTab },
            { value: 'branding', label: 'Branding & Appearance', content: brandingTab },
            { value: 'flags', label: 'Feature Flags', content: flagsTab },
            { value: 'integrations', label: 'Email & Integrations', content: integrationsTab },
          ]}
        />
      </div>
    </AdminShell>
  );
}
