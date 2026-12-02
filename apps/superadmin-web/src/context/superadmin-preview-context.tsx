'use client';

import * as React from 'react';
import { ALL_STUDIOS } from '@aeo-nexus/ui';
import {
  AgencyOperationalStatus,
  FIXTURE_AGENCIES,
  FIXTURE_FEATURE_FLAGS,
  FIXTURE_GLOBAL_USERS,
  FIXTURE_NOTIFICATIONS,
  FIXTURE_PLANS,
  FIXTURE_PLATFORM_ACTIVITY,
  FIXTURE_SECURITY_EVENTS,
  FIXTURE_SUPERADMIN_TEAM,
  FIXTURE_SUPPORT_TICKETS,
  FIXTURE_TENANTS,
  GlobalUserStatus,
  INITIAL_PLATFORM_CONFIG,
  PlatformActivityRecord,
  PlatformConfigState,
  SecurityEventFixture,
  StudioRolloutStage,
  SuperAdminAgency,
  SuperAdminFeatureFlag,
  SuperAdminGlobalUser,
  SuperAdminNotification,
  SuperAdminOperator,
  SuperAdminOperatorRole,
  SuperAdminPlan,
  SuperAdminPreviewViewMode,
  SuperAdminStudioConfig,
  SuperAdminSupportTicket,
  SuperAdminTenant,
  SupportTicketStatus,
  TenantStatus,
} from '../fixtures/superadmin-fixtures';

function buildInitialStudioConfigs(): Record<string, SuperAdminStudioConfig> {
  const map: Record<string, SuperAdminStudioConfig> = {};
  ALL_STUDIOS.forEach((studio, index) => {
    const isPreview = studio.status === 'preview';
    const stage: StudioRolloutStage = isPreview
      ? index % 3 === 0
        ? 'BETA_COHORT'
        : 'GA_PREVIEW'
      : 'PLANNED';
    map[studio.slug] = {
      slug: studio.slug,
      visibleGlobally: isPreview,
      rolloutStage: stage,
      rolloutPct: stage === 'GA_PREVIEW' ? 100 : stage === 'BETA_COHORT' ? 60 : 15,
      illustrativeMonthlyRuns: isPreview ? 420 + ((index * 197) % 2100) : 30 + ((index * 17) % 120),
      activeTenantsSample: isPreview ? 2 + (index % 5) : 1,
    };
  });
  return map;
}

interface SuperAdminPreviewContextValue {
  viewMode: SuperAdminPreviewViewMode;
  setViewMode: (mode: SuperAdminPreviewViewMode) => void;

  tenants: SuperAdminTenant[];
  updateTenantStatus: (id: string, status: TenantStatus) => void;

  users: SuperAdminGlobalUser[];
  updateUserStatus: (id: string, status: GlobalUserStatus) => void;

  agencies: SuperAdminAgency[];
  updateAgencyStatus: (id: string, status: AgencyOperationalStatus, verified?: boolean) => void;

  studioConfigs: Record<string, SuperAdminStudioConfig>;
  updateStudioConfig: (slug: string, patch: Partial<SuperAdminStudioConfig>) => void;

  plans: SuperAdminPlan[];

  featureFlags: SuperAdminFeatureFlag[];
  toggleFeatureFlag: (id: string, enabled: boolean) => void;
  updateFeatureFlagRollout: (id: string, rolloutPct: number) => void;
  toggleFlagTenantOverride: (flagId: string, tenantId: string) => void;

  platformConfig: PlatformConfigState;
  updatePlatformConfig: (patch: Partial<PlatformConfigState>) => void;

  tickets: SuperAdminSupportTicket[];
  updateTicket: (
    id: string,
    patch: Partial<Pick<SuperAdminSupportTicket, 'status' | 'assigneeName' | 'escalated'>>,
  ) => void;
  addTicketReply: (id: string, body: string) => void;

  /** Read-only fixture records — never mutated by local UI edits */
  securityEvents: SecurityEventFixture[];
  activityRecords: PlatformActivityRecord[];

  operators: SuperAdminOperator[];
  updateOperatorRole: (id: string, role: SuperAdminOperatorRole) => void;
  inviteOperatorPreview: (name: string, email: string, role: SuperAdminOperatorRole) => void;

  notifications: SuperAdminNotification[];
  toggleNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadCount: number;
  escalatedTicketsCount: number;

  resetPreviewState: () => void;
}

const SuperAdminPreviewContext = React.createContext<SuperAdminPreviewContextValue | null>(null);

export function SuperAdminPreviewProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = React.useState<SuperAdminPreviewViewMode>('populated');
  const [tenants, setTenants] = React.useState<SuperAdminTenant[]>(FIXTURE_TENANTS);
  const [users, setUsers] = React.useState<SuperAdminGlobalUser[]>(FIXTURE_GLOBAL_USERS);
  const [agencies, setAgencies] = React.useState<SuperAdminAgency[]>(FIXTURE_AGENCIES);
  const [studioConfigs, setStudioConfigs] = React.useState<Record<string, SuperAdminStudioConfig>>(
    () => buildInitialStudioConfigs(),
  );
  const [featureFlags, setFeatureFlags] =
    React.useState<SuperAdminFeatureFlag[]>(FIXTURE_FEATURE_FLAGS);
  const [platformConfig, setPlatformConfig] =
    React.useState<PlatformConfigState>(INITIAL_PLATFORM_CONFIG);
  const [tickets, setTickets] =
    React.useState<SuperAdminSupportTicket[]>(FIXTURE_SUPPORT_TICKETS);
  const [operators, setOperators] =
    React.useState<SuperAdminOperator[]>(FIXTURE_SUPERADMIN_TEAM);
  const [notifications, setNotifications] =
    React.useState<SuperAdminNotification[]>(FIXTURE_NOTIFICATIONS);

  const updateTenantStatus = React.useCallback((id: string, status: TenantStatus) => {
    setTenants((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }, []);

  const updateUserStatus = React.useCallback((id: string, status: GlobalUserStatus) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
  }, []);

  const updateAgencyStatus = React.useCallback(
    (id: string, status: AgencyOperationalStatus, verified?: boolean) => {
      setAgencies((prev) =>
        prev.map((a) =>
          a.id === id
            ? { ...a, status, verified: verified !== undefined ? verified : a.verified }
            : a,
        ),
      );
    },
    [],
  );

  const updateStudioConfig = React.useCallback(
    (slug: string, patch: Partial<SuperAdminStudioConfig>) => {
      setStudioConfigs((prev) => {
        const current = prev[slug];
        if (!current) return prev;
        return { ...prev, [slug]: { ...current, ...patch } };
      });
    },
    [],
  );

  const toggleFeatureFlag = React.useCallback((id: string, enabled: boolean) => {
    setFeatureFlags((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled, updatedAt: 'Just now (Preview)' } : f)),
    );
  }, []);

  const updateFeatureFlagRollout = React.useCallback((id: string, rolloutPct: number) => {
    setFeatureFlags((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, rolloutPct: Math.max(0, Math.min(100, rolloutPct)), updatedAt: 'Just now (Preview)' }
          : f,
      ),
    );
  }, []);

  const toggleFlagTenantOverride = React.useCallback((flagId: string, tenantId: string) => {
    setFeatureFlags((prev) =>
      prev.map((f) => {
        if (f.id !== flagId) return f;
        return {
          ...f,
          updatedAt: 'Just now (Preview)',
          tenantOverrides: f.tenantOverrides.map((ov) =>
            ov.tenantId === tenantId ? { ...ov, enabled: !ov.enabled } : ov,
          ),
        };
      }),
    );
  }, []);

  const updatePlatformConfig = React.useCallback((patch: Partial<PlatformConfigState>) => {
    setPlatformConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateTicket = React.useCallback(
    (
      id: string,
      patch: Partial<Pick<SuperAdminSupportTicket, 'status' | 'assigneeName' | 'escalated'>>,
    ) => {
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: 'Just now (Preview)' } : t)),
      );
    },
    [],
  );

  const addTicketReply = React.useCallback((id: string, body: string) => {
    const trimmed = body.trim();
    if (!trimmed) return;
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              status: t.status === 'OPEN' ? ('IN_PROGRESS' as SupportTicketStatus) : t.status,
              updatedAt: 'Just now (Preview)',
              messages: [
                ...t.messages,
                {
                  id: `reply-${Date.now()}`,
                  author: 'Sora Chen (Superadmin Preview)',
                  role: 'Superadmin Escalation',
                  body: trimmed,
                  timestamp: 'Just now (Local preview — no email sent)',
                },
              ],
            }
          : t,
      ),
    );
  }, []);

  const updateOperatorRole = React.useCallback((id: string, role: SuperAdminOperatorRole) => {
    setOperators((prev) => prev.map((op) => (op.id === id ? { ...op, role } : op)));
  }, []);

  const inviteOperatorPreview = React.useCallback(
    (name: string, email: string, role: SuperAdminOperatorRole) => {
      const next: SuperAdminOperator = {
        id: `sa-preview-${Date.now()}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role,
        status: 'INVITED_PREVIEW',
        mfaHardwareKeySample: 'Pending Enrollment',
        lastSeen: 'Never (Preview Invite)',
      };
      setOperators((prev) => [next, ...prev]);
    },
    [],
  );

  const toggleNotificationRead = React.useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  }, []);

  const markAllNotificationsRead = React.useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const resetPreviewState = React.useCallback(() => {
    setViewMode('populated');
    setTenants(FIXTURE_TENANTS);
    setUsers(FIXTURE_GLOBAL_USERS);
    setAgencies(FIXTURE_AGENCIES);
    setStudioConfigs(buildInitialStudioConfigs());
    setFeatureFlags(FIXTURE_FEATURE_FLAGS);
    setPlatformConfig(INITIAL_PLATFORM_CONFIG);
    setTickets(FIXTURE_SUPPORT_TICKETS);
    setOperators(FIXTURE_SUPERADMIN_TEAM);
    setNotifications(FIXTURE_NOTIFICATIONS);
  }, []);

  const unreadCount = React.useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );
  const escalatedTicketsCount = React.useMemo(
    () => tickets.filter((t) => t.escalated && t.status !== 'RESOLVED').length,
    [tickets],
  );

  const value = React.useMemo<SuperAdminPreviewContextValue>(
    () => ({
      viewMode,
      setViewMode,
      tenants,
      updateTenantStatus,
      users,
      updateUserStatus,
      agencies,
      updateAgencyStatus,
      studioConfigs,
      updateStudioConfig,
      plans: FIXTURE_PLANS,
      featureFlags,
      toggleFeatureFlag,
      updateFeatureFlagRollout,
      toggleFlagTenantOverride,
      platformConfig,
      updatePlatformConfig,
      tickets,
      updateTicket,
      addTicketReply,
      securityEvents: FIXTURE_SECURITY_EVENTS,
      activityRecords: FIXTURE_PLATFORM_ACTIVITY,
      operators,
      updateOperatorRole,
      inviteOperatorPreview,
      notifications,
      toggleNotificationRead,
      markAllNotificationsRead,
      unreadCount,
      escalatedTicketsCount,
      resetPreviewState,
    }),
    [
      viewMode,
      tenants,
      updateTenantStatus,
      users,
      updateUserStatus,
      agencies,
      updateAgencyStatus,
      studioConfigs,
      updateStudioConfig,
      featureFlags,
      toggleFeatureFlag,
      updateFeatureFlagRollout,
      toggleFlagTenantOverride,
      platformConfig,
      updatePlatformConfig,
      tickets,
      updateTicket,
      addTicketReply,
      operators,
      updateOperatorRole,
      inviteOperatorPreview,
      notifications,
      toggleNotificationRead,
      markAllNotificationsRead,
      unreadCount,
      escalatedTicketsCount,
      resetPreviewState,
    ],
  );

  return (
    <SuperAdminPreviewContext.Provider value={value}>{children}</SuperAdminPreviewContext.Provider>
  );
}

export function useSuperAdminPreview(): SuperAdminPreviewContextValue {
  const ctx = React.useContext(SuperAdminPreviewContext);
  if (!ctx) {
    throw new Error('useSuperAdminPreview must be used within SuperAdminPreviewProvider');
  }
  return ctx;
}
