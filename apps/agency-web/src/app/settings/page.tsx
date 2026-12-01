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
  Textarea,
  ThemeToggle,
  useToast,
} from '@aeo-nexus/ui';
import { AgencyShell } from '../../components/layout/agency-shell';
import { useAgencyPreview } from '../../context/agency-preview-context';

export default function AgencySettingsPage() {
  const { toast } = useToast();
  const {
    agencyProfile,
    updateAgencyProfile,
    notificationPrefs,
    updateNotificationPrefs,
  } = useAgencyPreview();

  const [tab, setTab] = React.useState('profile');
  const [agencyName, setAgencyName] = React.useState(agencyProfile.agencyName);
  const [legalEntity, setLegalEntity] = React.useState(agencyProfile.legalEntity);
  const [website, setWebsite] = React.useState(agencyProfile.website);
  const [contactEmail, setContactEmail] = React.useState(agencyProfile.contactEmail);
  const [timezone, setTimezone] = React.useState(agencyProfile.timezone);
  const [summary, setSummary] = React.useState(agencyProfile.summary);
  const [whiteLabelDomain, setWhiteLabelDomain] = React.useState(agencyProfile.whiteLabelDomain);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agencyName.trim()) {
      toast({ variant: 'warning', title: 'Agency name is required' });
      return;
    }
    updateAgencyProfile({
      agencyName: agencyName.trim(),
      legalEntity: legalEntity.trim(),
      website: website.trim(),
      contactEmail: contactEmail.trim(),
      timezone,
      summary: summary.trim(),
      whiteLabelDomain: whiteLabelDomain.trim(),
    });
    toast({
      variant: 'success',
      title: 'Agency settings updated locally',
      description: 'Future backend sync will persist via PATCH /agency/settings.',
    });
  };

  const profileTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Agency Brand &amp; Partner Profile</CardTitle>
        <CardDescription>
          Configure agency identity shown in navigation, proposals, and client scorecards.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSaveProfile} className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Agency Display Name"
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              required
            />
            <Input
              label="Legal Entity (Preview)"
              value={legalEntity}
              onChange={(e) => setLegalEntity(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Agency Website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
            <Input
              label="Partner Contact Email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
            />
          </div>
          <Select
            label="Default Reporting Timezone"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            options={[
              { value: 'UTC-08:00 (Pacific Time)', label: 'UTC-08:00 (Pacific Time)' },
              { value: 'UTC-05:00 (Eastern Time)', label: 'UTC-05:00 (Eastern Time)' },
              { value: 'UTC+00:00 (London / UTC)', label: 'UTC+00:00 (London / UTC)' },
              { value: 'UTC+01:00 (Central European)', label: 'UTC+01:00 (Central European)' },
            ]}
          />
          <Textarea
            label="Agency Positioning Summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
          />
          <div className="flex justify-end">
            <Button type="submit" variant="primary">
              Save Agency Profile Preview
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );

  const appearanceTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Appearance &amp; White-Label Preview</CardTitle>
        <CardDescription>
          Switch between Light, Dark, and System theme modes using shared AEO Nexus tokens.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 max-w-2xl">
        <ThemeToggle variant="segmented" />

        <div className="pt-4 border-t border-nexus-border space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-nexus-text">Client Portal Domain Preview</h2>
            <Badge variant="outline" size="sm">
              DNS Verification Deferred
            </Badge>
          </div>
          <Input
            label="Custom White-Label Domain (Preview Only)"
            value={whiteLabelDomain}
            onChange={(e) => setWhiteLabelDomain(e.target.value)}
            hint="No DNS or TLS certificate provisioning occurs in frontend preview mode."
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              updateAgencyProfile({ whiteLabelDomain: whiteLabelDomain.trim() });
              toast({ variant: 'info', title: 'White-label domain preview updated locally' });
            }}
          >
            Update Domain Preview
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const notificationsTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Partner Notification Preferences</CardTitle>
        <CardDescription>
          Control which multi-client events appear in the Agency Notification Center.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 max-w-2xl">
        <Switch
          label="Client onboarding milestone alerts"
          description="Alert account leads whenever a client completes or stalls on setup steps."
          checked={notificationPrefs.onboardingAlerts}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ onboardingAlerts: checked });
            toast({ variant: 'info', title: 'Preference updated locally' });
          }}
        />
        <Switch
          label="Proposal & deliverable status changes"
          description="Notify when client previews are marked Approved or Revision Requested."
          checked={notificationPrefs.proposalStatusChanges}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ proposalStatusChanges: checked });
            toast({ variant: 'info', title: 'Preference updated locally' });
          }}
        />
        <Switch
          label="Client health & SLA watch warnings"
          description="Highlight client accounts whose sample health index dips below 75%."
          checked={notificationPrefs.clientHealthWarnings}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ clientHealthWarnings: checked });
            toast({ variant: 'info', title: 'Preference updated locally' });
          }}
        />
        <Switch
          label="Pooled credit threshold alerts"
          description="Warn partners when a managed client nears its illustrative monthly cap."
          checked={notificationPrefs.creditThresholdAlerts}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ creditThresholdAlerts: checked });
            toast({ variant: 'info', title: 'Preference updated locally' });
          }}
        />
        <Switch
          label="Weekly partner digest email (Planned)"
          description="Consolidated Monday morning agency delivery report once email service connects."
          checked={notificationPrefs.weeklyPartnerDigest}
          onCheckedChange={(checked) => {
            updateNotificationPrefs({ weeklyPartnerDigest: checked });
            toast({ variant: 'info', title: 'Preference updated locally' });
          }}
        />
      </CardContent>
    </Card>
  );

  const governanceTab = (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Tenant Isolation &amp; API Connectors (Deferred)</CardTitle>
        <CardDescription>
          Production webhooks, SSO, and third-party connectors activate after backend integration.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 max-w-2xl">
        <Notification variant="info" title="Frontend-Only Security & Connectors">
          No API keys, webhook secrets, or external OAuth integrations are stored or called during
          Stage F4. Planned integrations include Search Console telemetry, CRM sync, and Slack
          approval routing.
        </Notification>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {[
            { name: 'Row-Level Tenant Isolation', status: 'Planned (Prisma / API)' },
            { name: 'Partner SAML / OIDC SSO', status: 'Planned (Enterprise)' },
            { name: 'Client Webhook Dispatch', status: 'Deferred to Worker Stage' },
            { name: 'Automated Scorecard Emailing', status: 'Deferred to Backend Stage' },
          ].map((item) => (
            <div key={item.name} className="rounded-xl border border-nexus-border bg-nexus-bg p-3.5">
              <p className="font-semibold text-nexus-text">{item.name}</p>
              <p className="text-nexus-muted mt-0.5">{item.status}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <AgencyShell breadcrumbs={[{ label: 'Agency Settings' }]}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-nexus-text">
            Agency Profile, Preferences &amp; Settings
          </h1>
          <p className="text-sm text-nexus-muted">
            Manage agency branding, appearance, partner notifications, and governance defaults.
          </p>
        </div>

        <Tabs
          ariaLabel="Agency settings tabs"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'profile', label: 'Agency Profile', content: profileTab },
            { value: 'appearance', label: 'Appearance & White-Label', content: appearanceTab },
            { value: 'notifications', label: 'Notifications', content: notificationsTab },
            { value: 'governance', label: 'Governance & Integrations', content: governanceTab },
          ]}
        />
      </div>
    </AgencyShell>
  );
}
