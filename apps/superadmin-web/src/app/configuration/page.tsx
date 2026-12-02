'use client';

import * as React from 'react';
import {
  AlertDialog,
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
import { SuperAdminShell } from '../../components/layout/superadmin-shell';
import { useSuperAdminPreview } from '../../context/superadmin-preview-context';
import { PlatformConfigState } from '../../fixtures/superadmin-fixtures';

export default function SuperAdminConfigurationPage() {
  const { platformConfig, updatePlatformConfig } = useSuperAdminPreview();
  const { toast } = useToast();

  const [tab, setTab] = React.useState('general');
  const [name, setName] = React.useState(platformConfig.platformName);
  const [supportEmail, setSupportEmail] = React.useState(platformConfig.supportEmail);
  const [domain, setDomain] = React.useState(platformConfig.primaryDomain);
  const [region, setRegion] = React.useState(platformConfig.defaultRegion);
  const [maintMsg, setMaintMsg] = React.useState(platformConfig.maintenanceMessage);
  const [confirmMaint, setConfirmMaint] = React.useState<boolean | null>(null);

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformConfig({
      platformName: name.trim() || platformConfig.platformName,
      supportEmail: supportEmail.trim() || platformConfig.supportEmail,
      primaryDomain: domain.trim() || platformConfig.primaryDomain,
      defaultRegion: region,
    });
    toast({ variant: 'success', title: 'General platform settings saved in local preview' });
  };

  const generalTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">General Platform Settings (Preview)</CardTitle>
        <CardDescription>
          Identity, routing domain, and default region metadata stored locally in React state.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSaveGeneral} className="space-y-4 max-w-2xl">
          <Input
            label="Platform Display Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Operations Support Contact"
            type="email"
            value={supportEmail}
            onChange={(e) => setSupportEmail(e.target.value)}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Primary App Domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              required
            />
            <Select
              label="Default Provisioning Region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              options={[
                { value: 'US-East (Primary Preview)', label: 'US-East (Primary Preview)' },
                { value: 'US-West (Preview)', label: 'US-West (Preview)' },
                { value: 'EU-West (Preview)', label: 'EU-West (Preview)' },
              ]}
            />
          </div>
          <Button type="submit" variant="primary">
            Save General Preview
          </Button>
        </form>
      </CardContent>
    </Card>
  );

  const accessMaintTab = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <Card className="lg:col-span-6">
        <CardHeader>
          <CardTitle className="text-base">Maintenance Mode Preview</CardTitle>
          <CardDescription>
            Toggles the global top maintenance banner inside the Superadmin preview shell.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Switch
            label="Enable Maintenance Banner Preview"
            description="Requires confirmation. Visual preview only — does not pause any service."
            checked={platformConfig.maintenanceModePreview}
            onCheckedChange={(checked) => setConfirmMaint(checked)}
          />
          <Input
            label="Banner Message Preview"
            value={maintMsg}
            onChange={(e) => setMaintMsg(e.target.value)}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              updatePlatformConfig({ maintenanceMessage: maintMsg });
              toast({ variant: 'info', title: 'Maintenance banner message updated locally' });
            }}
          >
            Update Banner Text
          </Button>
        </CardContent>
      </Card>

      <Card className="lg:col-span-6">
        <CardHeader>
          <CardTitle className="text-base">Registration Availability Preview</CardTitle>
          <CardDescription>
            Preview controls for public workspace sign-ups and agency partner intake.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select
            label="Public Registration Mode"
            value={platformConfig.publicRegistrationMode}
            onChange={(e) => {
              updatePlatformConfig({
                publicRegistrationMode: e.target
                  .value as PlatformConfigState['publicRegistrationMode'],
              });
              toast({ variant: 'info', title: 'Registration mode updated in local preview' });
            }}
            options={[
              { value: 'Open Preview', label: 'Open Self-Signup (Preview)' },
              { value: 'Invite-Only Preview', label: 'Invite-Only Cohort (Preview)' },
              { value: 'Paused Preview', label: 'Registrations Paused (Preview)' },
            ]}
          />
          <Switch
            label="Allow Agency Partner Self-Application (Preview)"
            checked={platformConfig.agencySelfSignupEnabled}
            onCheckedChange={(checked) => {
              updatePlatformConfig({ agencySelfSignupEnabled: checked });
              toast({ variant: 'info', title: 'Agency intake preference updated locally' });
            }}
          />
        </CardContent>
      </Card>
    </div>
  );

  const brandingTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Branding &amp; Theme Preview</CardTitle>
        <CardDescription>
          Verified AEO Nexus design palette shared across Public, Customer, Agency, Admin, and
          Superadmin portals.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-nexus-border bg-nexus-bg p-4">
          <div>
            <p className="text-sm font-semibold text-nexus-text">Color Scheme Toggle</p>
            <p className="text-xs text-nexus-muted">
              Switch between Warm Light and Enterprise Dark surface tokens.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            { name: 'Primary Teal', hex: '#087F75', swatch: 'bg-[#087F75]' },
            { name: 'Warm Background', hex: '#FAFBFA', swatch: 'bg-[#FAFBFA] border border-nexus-border' },
            { name: 'Soft Mint', hex: '#DCEFE9', swatch: 'bg-[#DCEFE9]' },
            { name: 'Secondary Accent', hex: '#3B82F6', swatch: 'bg-[#3B82F6]' },
          ].map((token) => (
            <div
              key={token.name}
              className="rounded-xl border border-nexus-border bg-nexus-bg p-3 space-y-2"
            >
              <div className={`h-8 rounded-lg ${token.swatch}`} />
              <p className="font-semibold text-nexus-text">{token.name}</p>
              <p className="font-mono text-nexus-muted">{token.hex}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  const integrationsTab = (
    <div className="space-y-4">
      <Notification variant="warning" title="External Providers Not Connected — Zero Secrets Stored">
        This frontend-only control plane never collects, accepts, or stores API keys, SMTP
        passwords, Stripe keys, or object-storage credentials. Secret management connects strictly
        via backend vault infrastructure.
      </Notification>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            name: 'Transactional Email Delivery (SMTP / Postmark)',
            purpose: 'Password resets, operator invites, and escalation alerts',
            status: 'Not Connected',
          },
          {
            name: 'AI Model Provider Gateway',
            purpose: 'Multi-provider LLM routing across 28 AI Studios',
            status: 'Not Connected',
          },
          {
            name: 'Commercial Billing & Subscriptions (Stripe)',
            purpose: 'Plan pricing, invoicing, and seat metering',
            status: 'Not Connected',
          },
          {
            name: 'Object Storage & Media CDN (Cloudflare R2 / S3)',
            purpose: 'Tenant exports, media studio assets, and archives',
            status: 'Not Connected',
          },
        ].map((provider) => (
          <Card key={provider.name}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-sm">{provider.name}</CardTitle>
                <Badge variant="outline" size="sm">
                  {provider.status}
                </Badge>
              </div>
              <CardDescription>{provider.purpose}</CardDescription>
            </CardHeader>
            <CardContent className="pt-2 flex items-center justify-between">
              <span className="text-xs text-nexus-muted">Deferred to backend integration</span>
              <Button variant="outline" size="sm" disabled title="Requires backend secret vault">
                Configure Later
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <SuperAdminShell breadcrumbs={[{ label: 'Platform Configuration' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Platform Configuration
          </h1>
          <p className="text-sm text-nexus-muted">
            Root platform settings, maintenance mode preview, registration availability, branding
            tokens, and external integration status.
          </p>
        </div>

        <Tabs
          ariaLabel="Platform configuration sections"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'general', label: 'General Settings', content: generalTab },
            { value: 'maintenance', label: 'Maintenance & Registration', content: accessMaintTab },
            { value: 'branding', label: 'Branding & Theme', content: brandingTab },
            { value: 'integrations', label: 'Email & Integrations', content: integrationsTab },
          ]}
        />
      </div>

      <AlertDialog
        isOpen={confirmMaint !== null}
        onClose={() => setConfirmMaint(null)}
        variant="danger"
        title={
          confirmMaint
            ? 'Enable Maintenance Banner Preview?'
            : 'Disable Maintenance Banner Preview?'
        }
        description="Toggles the visual maintenance banner in local preview state only. No live platform endpoint or user session is interrupted."
        confirmLabel="Confirm Banner Preview"
        onConfirm={() => {
          if (confirmMaint === null) return;
          updatePlatformConfig({ maintenanceModePreview: confirmMaint });
          toast({
            variant: confirmMaint ? 'warning' : 'success',
            title: `Maintenance banner preview ${confirmMaint ? 'enabled' : 'disabled'}`,
          });
          setConfirmMaint(null);
        }}
      />
    </SuperAdminShell>
  );
}
