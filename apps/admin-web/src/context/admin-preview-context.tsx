'use client';

import * as React from 'react';
import { ALL_STUDIOS } from '@aeo-nexus/ui';
import {
  AdminAgencyRecord,
  AdminAuditRecord,
  AdminContentRecord,
  AdminCustomerRecord,
  AdminNotification,
  AdminPreviewViewMode,
  AdminProjectRecord,
  AdminProjectStatus,
  AdminRole,
  AdminSubscriptionRecord,
  AdminSupportTicket,
  AdminTeamMember,
  AgencyStatus,
  ContentKind,
  ContentStatus,
  CustomerStatus,
  FIXTURE_ADMIN_NOTIFICATIONS,
  FIXTURE_ADMIN_PROJECTS,
  FIXTURE_ADMIN_TEAM,
  FIXTURE_AGENCIES,
  FIXTURE_AUDIT_RECORDS,
  FIXTURE_CONTENT_ITEMS,
  FIXTURE_CUSTOMERS,
  FIXTURE_SUBSCRIPTIONS,
  FIXTURE_SUPPORT_TICKETS,
  INITIAL_FEATURE_FLAGS,
  INITIAL_SYSTEM_SETTINGS,
  StudioAdminConfigPreview,
  SubscriptionStatus,
} from '../fixtures/admin-fixtures';

interface AdminPreviewContextValue {
  viewMode: AdminPreviewViewMode;
  setViewMode: (mode: AdminPreviewViewMode) => void;

  customers: AdminCustomerRecord[];
  updateCustomerStatus: (id: string, status: CustomerStatus) => void;

  agencies: AdminAgencyRecord[];
  updateAgencyStatus: (id: string, status: AgencyStatus, verified?: boolean) => void;

  projects: AdminProjectRecord[];
  updateProjectStatus: (id: string, status: AdminProjectStatus, progress?: number) => void;

  studioConfigs: Record<string, StudioAdminConfigPreview>;
  updateStudioConfig: (slug: string, patch: Partial<StudioAdminConfigPreview>) => void;

  subscriptions: AdminSubscriptionRecord[];
  updateSubscriptionStatus: (id: string, status: SubscriptionStatus) => void;

  contentItems: AdminContentRecord[];
  createContentDraft: (input: {
    title: string;
    kind: ContentKind;
    summary: string;
    markdownBody: string;
  }) => AdminContentRecord;
  updateContentItem: (id: string, patch: Partial<AdminContentRecord>) => void;
  updateContentStatus: (id: string, status: ContentStatus) => void;

  tickets: AdminSupportTicket[];
  updateTicket: (id: string, patch: Partial<Pick<AdminSupportTicket, 'status' | 'assigneeName'>>) => void;
  addTicketReplyPreview: (id: string, body: string) => void;

  auditRecords: AdminAuditRecord[];

  adminTeam: AdminTeamMember[];
  updateAdminRole: (id: string, role: AdminRole) => void;
  inviteAdminPreview: (input: { name: string; email: string; role: AdminRole }) => void;

  notifications: AdminNotification[];
  unreadCount: number;
  markNotificationRead: (id: string, read?: boolean) => void;
  markAllNotificationsRead: () => void;

  systemSettings: typeof INITIAL_SYSTEM_SETTINGS;
  updateSystemSettings: (patch: Partial<typeof INITIAL_SYSTEM_SETTINGS>) => void;
  featureFlags: typeof INITIAL_FEATURE_FLAGS;
  updateFeatureFlags: (patch: Partial<typeof INITIAL_FEATURE_FLAGS>) => void;
}

const AdminPreviewContext = React.createContext<AdminPreviewContextValue | undefined>(undefined);

let seq = 3000;
function nextId(prefix: string): string {
  seq += 1;
  return `${prefix}-local-${seq}`;
}

function buildInitialStudioConfigs(): Record<string, StudioAdminConfigPreview> {
  const map: Record<string, StudioAdminConfigPreview> = {};
  ALL_STUDIOS.forEach((studio, idx) => {
    map[studio.slug] = {
      slug: studio.slug,
      visibleInCatalog: true,
      availabilityMode: studio.status === 'preview' ? 'MVP_PREVIEW' : 'ROADMAP_LOCKED',
      illustrativeRuns30d: studio.status === 'preview' ? 220 + ((idx * 47) % 410) : 15 + ((idx * 13) % 60),
      illustrativeActiveWorkspaces: studio.status === 'preview' ? 8 + (idx % 12) : 1 + (idx % 4),
      rateLimitTierLabel: studio.status === 'preview' ? 'Standard Preview Quota' : 'Roadmap Disabled',
    };
  });
  return map;
}

export function AdminPreviewProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = React.useState<AdminPreviewViewMode>('populated');
  const [customers, setCustomers] = React.useState<AdminCustomerRecord[]>(FIXTURE_CUSTOMERS);
  const [agencies, setAgencies] = React.useState<AdminAgencyRecord[]>(FIXTURE_AGENCIES);
  const [projects, setProjects] = React.useState<AdminProjectRecord[]>(FIXTURE_ADMIN_PROJECTS);
  const [studioConfigs, setStudioConfigs] = React.useState<Record<string, StudioAdminConfigPreview>>(
    buildInitialStudioConfigs,
  );
  const [subscriptions, setSubscriptions] =
    React.useState<AdminSubscriptionRecord[]>(FIXTURE_SUBSCRIPTIONS);
  const [contentItems, setContentItems] =
    React.useState<AdminContentRecord[]>(FIXTURE_CONTENT_ITEMS);
  const [tickets, setTickets] = React.useState<AdminSupportTicket[]>(FIXTURE_SUPPORT_TICKETS);
  const [adminTeam, setAdminTeam] = React.useState<AdminTeamMember[]>(FIXTURE_ADMIN_TEAM);
  const [notifications, setNotifications] =
    React.useState<AdminNotification[]>(FIXTURE_ADMIN_NOTIFICATIONS);
  const [systemSettings, setSystemSettings] = React.useState(INITIAL_SYSTEM_SETTINGS);
  const [featureFlags, setFeatureFlags] = React.useState(INITIAL_FEATURE_FLAGS);

  const updateCustomerStatus = React.useCallback((id: string, status: CustomerStatus) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status,
              recentActivity: [
                {
                  id: nextId('ca'),
                  summary: `Status changed to ${status} in local preview`,
                  timestamp: 'Just now',
                },
                ...c.recentActivity,
              ],
            }
          : c,
      ),
    );
  }, []);

  const updateAgencyStatus = React.useCallback(
    (id: string, status: AgencyStatus, verified?: boolean) => {
      setAgencies((prev) =>
        prev.map((a) =>
          a.id === id
            ? {
                ...a,
                status,
                verificationLabel:
                  verified === true
                    ? 'Verified Partner (Preview)'
                    : status === 'PENDING_VERIFICATION'
                      ? 'Verification Pending'
                      : a.verificationLabel,
                onboardingPct: verified === true ? 100 : a.onboardingPct,
              }
            : a,
        ),
      );
    },
    [],
  );

  const updateProjectStatus = React.useCallback(
    (id: string, status: AdminProjectStatus, progress?: number) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                status,
                progress:
                  typeof progress === 'number'
                    ? progress
                    : status === 'COMPLETED'
                      ? 100
                      : p.progress,
                updatedAt: 'Just now',
                activity: [
                  {
                    id: nextId('pa'),
                    actor: 'Daniel Park (Preview)',
                    summary: `Updated project status to ${status.replace('_', ' ')}`,
                    timestamp: 'Just now',
                  },
                  ...p.activity,
                ],
              }
            : p,
        ),
      );
    },
    [],
  );

  const updateStudioConfig = React.useCallback(
    (slug: string, patch: Partial<StudioAdminConfigPreview>) => {
      setStudioConfigs((prev) => {
        const existing = prev[slug];
        if (!existing) return prev;
        return { ...prev, [slug]: { ...existing, ...patch } };
      });
    },
    [],
  );

  const updateSubscriptionStatus = React.useCallback((id: string, status: SubscriptionStatus) => {
    setSubscriptions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  }, []);

  const createContentDraft = React.useCallback(
    (input: {
      title: string;
      kind: ContentKind;
      summary: string;
      markdownBody: string;
    }): AdminContentRecord => {
      const slug = input.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const created: AdminContentRecord = {
        id: nextId('cnt'),
        title: input.title,
        slug: slug || 'new-resource-draft',
        kind: input.kind,
        status: 'DRAFT',
        author: 'Daniel Park (Preview)',
        summary: input.summary,
        markdownBody: input.markdownBody,
        updatedAt: 'Just now',
        isLocalPreview: true,
      };
      setContentItems((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateContentItem = React.useCallback(
    (id: string, patch: Partial<AdminContentRecord>) => {
      setContentItems((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: 'Just now' } : c)),
      );
    },
    [],
  );

  const updateContentStatus = React.useCallback((id: string, status: ContentStatus) => {
    setContentItems((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status, updatedAt: 'Just now' } : c)),
    );
  }, []);

  const updateTicket = React.useCallback(
    (id: string, patch: Partial<Pick<AdminSupportTicket, 'status' | 'assigneeName'>>) => {
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: 'Just now' } : t)),
      );
    },
    [],
  );

  const addTicketReplyPreview = React.useCallback((id: string, body: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              updatedAt: 'Just now',
              messages: [
                ...t.messages,
                {
                  id: nextId('msg'),
                  senderName: 'Daniel Park (Preview)',
                  senderRole: 'Support Agent',
                  body,
                  timestamp: 'Just now (Local Preview)',
                },
              ],
            }
          : t,
      ),
    );
  }, []);

  const updateAdminRole = React.useCallback((id: string, role: AdminRole) => {
    setAdminTeam((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
  }, []);

  const inviteAdminPreview = React.useCallback(
    (input: { name: string; email: string; role: AdminRole }) => {
      setAdminTeam((prev) => [
        ...prev,
        {
          id: nextId('adm'),
          name: input.name,
          email: input.email,
          role: input.role,
          status: 'INVITED_PREVIEW',
          lastSeen: 'Local preview invite',
          mfaPreviewStatus: 'Pending',
        },
      ]);
    },
    [],
  );

  const markNotificationRead = React.useCallback((id: string, read = true) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read } : n)));
  }, []);

  const markAllNotificationsRead = React.useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = React.useMemo(
    () => (viewMode === 'populated' ? notifications.filter((n) => !n.read).length : 0),
    [notifications, viewMode],
  );

  const updateSystemSettings = React.useCallback(
    (patch: Partial<typeof INITIAL_SYSTEM_SETTINGS>) => {
      setSystemSettings((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const updateFeatureFlags = React.useCallback(
    (patch: Partial<typeof INITIAL_FEATURE_FLAGS>) => {
      setFeatureFlags((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const value = React.useMemo<AdminPreviewContextValue>(
    () => ({
      viewMode,
      setViewMode,
      customers,
      updateCustomerStatus,
      agencies,
      updateAgencyStatus,
      projects,
      updateProjectStatus,
      studioConfigs,
      updateStudioConfig,
      subscriptions,
      updateSubscriptionStatus,
      contentItems,
      createContentDraft,
      updateContentItem,
      updateContentStatus,
      tickets,
      updateTicket,
      addTicketReplyPreview,
      auditRecords: FIXTURE_AUDIT_RECORDS,
      adminTeam,
      updateAdminRole,
      inviteAdminPreview,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      systemSettings,
      updateSystemSettings,
      featureFlags,
      updateFeatureFlags,
    }),
    [
      viewMode,
      customers,
      updateCustomerStatus,
      agencies,
      updateAgencyStatus,
      projects,
      updateProjectStatus,
      studioConfigs,
      updateStudioConfig,
      subscriptions,
      updateSubscriptionStatus,
      contentItems,
      createContentDraft,
      updateContentItem,
      updateContentStatus,
      tickets,
      updateTicket,
      addTicketReplyPreview,
      adminTeam,
      updateAdminRole,
      inviteAdminPreview,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      systemSettings,
      updateSystemSettings,
      featureFlags,
      updateFeatureFlags,
    ],
  );

  return <AdminPreviewContext.Provider value={value}>{children}</AdminPreviewContext.Provider>;
}

export function useAdminPreview(): AdminPreviewContextValue {
  const ctx = React.useContext(AdminPreviewContext);
  if (!ctx) {
    throw new Error('useAdminPreview must be used within AdminPreviewProvider');
  }
  return ctx;
}
