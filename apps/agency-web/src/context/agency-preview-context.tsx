'use client';

import * as React from 'react';
import {
  AgencyActivityEntry,
  AgencyAsset,
  AgencyClient,
  AgencyNotification,
  AgencyPreviewViewMode,
  AgencyProject,
  AgencyProjectStatus,
  AgencyProposal,
  AgencyReportRecord,
  AgencyServicePackage,
  AgencyStaffMember,
  AgencyStaffRole,
  AgencyTask,
  AgencyTaskPriority,
  AgencyTaskStatus,
  ClientStatus,
  FIXTURE_AGENCY_ACTIVITY,
  FIXTURE_AGENCY_ASSETS,
  FIXTURE_AGENCY_NOTIFICATIONS,
  FIXTURE_AGENCY_PROJECTS,
  FIXTURE_AGENCY_REPORTS,
  FIXTURE_AGENCY_STAFF,
  FIXTURE_AGENCY_TASKS,
  FIXTURE_CLIENTS,
  FIXTURE_PROPOSALS,
  FIXTURE_SERVICE_PACKAGES,
  INITIAL_AGENCY_NOTIFICATION_PREFS,
  INITIAL_AGENCY_PROFILE,
  ProposalStatus,
} from '../fixtures/agency-fixtures';

interface AgencyPreviewContextValue {
  viewMode: AgencyPreviewViewMode;
  setViewMode: (mode: AgencyPreviewViewMode) => void;

  selectedClientId: string | 'ALL';
  setSelectedClientId: (clientId: string | 'ALL') => void;

  clients: AgencyClient[];
  createClient: (input: {
    name: string;
    industry: string;
    website: string;
    accountLead: string;
    servicePackageId: string;
    primaryContactName: string;
    primaryContactEmail: string;
  }) => AgencyClient;
  updateClient: (id: string, patch: Partial<AgencyClient>) => void;
  toggleOnboardingStep: (clientId: string, stepId: string) => void;

  projects: AgencyProject[];
  createProject: (input: {
    clientId: string;
    name: string;
    summary: string;
    status: AgencyProjectStatus;
    owner: string;
    dueDate: string;
  }) => AgencyProject;
  updateProject: (id: string, patch: Partial<AgencyProject>) => void;
  toggleProjectMilestone: (projectId: string, milestoneId: string) => void;

  tasks: AgencyTask[];
  createTask: (input: {
    clientId: string;
    projectId: string;
    title: string;
    priority: AgencyTaskPriority;
    assigneeId: string;
    dueDate: string;
    effortHours: number;
  }) => AgencyTask;
  cycleTaskStatus: (taskId: string) => void;
  updateTaskStatus: (taskId: string, status: AgencyTaskStatus) => void;

  staff: AgencyStaffMember[];
  inviteStaffPreview: (input: {
    name: string;
    email: string;
    role: AgencyStaffRole;
    specialty: string;
  }) => void;
  updateStaffAssignments: (staffId: string, clientIds: string[], role?: AgencyStaffRole) => void;
  removeStaffPreview: (staffId: string) => void;

  servicePackages: AgencyServicePackage[];
  createServicePackage: (input: {
    name: string;
    tierLabel: string;
    pricingLabel: 'TBD' | 'Custom Scope';
    cadence: string;
    summary: string;
    deliverables: string[];
  }) => AgencyServicePackage;

  proposals: AgencyProposal[];
  createProposal: (input: {
    clientId: string;
    title: string;
    servicePackageId: string;
    owner: string;
    markdownBody: string;
    deliverableHighlights: string[];
  }) => AgencyProposal;
  updateProposalStatus: (id: string, status: ProposalStatus) => void;

  reports: AgencyReportRecord[];
  createReportPreview: (input: {
    clientId: string;
    title: string;
    periodLabel: string;
    summary: string;
  }) => AgencyReportRecord;

  assets: AgencyAsset[];
  addPreviewAsset: (asset: Omit<AgencyAsset, 'id' | 'isLocalPreview'>) => AgencyAsset;
  deletePreviewAsset: (id: string) => void;

  notifications: AgencyNotification[];
  unreadCount: number;
  markNotificationRead: (id: string, read?: boolean) => void;
  markAllNotificationsRead: () => void;
  activityFeed: AgencyActivityEntry[];

  agencyProfile: typeof INITIAL_AGENCY_PROFILE;
  updateAgencyProfile: (patch: Partial<typeof INITIAL_AGENCY_PROFILE>) => void;
  notificationPrefs: typeof INITIAL_AGENCY_NOTIFICATION_PREFS;
  updateNotificationPrefs: (patch: Partial<typeof INITIAL_AGENCY_NOTIFICATION_PREFS>) => void;
}

const AgencyPreviewContext = React.createContext<AgencyPreviewContextValue | undefined>(undefined);

let seq = 2000;
function nextId(prefix: string): string {
  seq += 1;
  return `${prefix}-local-${seq}`;
}

export function AgencyPreviewProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = React.useState<AgencyPreviewViewMode>('populated');
  const [selectedClientId, setSelectedClientId] = React.useState<string | 'ALL'>('ALL');

  const [clients, setClients] = React.useState<AgencyClient[]>(FIXTURE_CLIENTS);
  const [projects, setProjects] = React.useState<AgencyProject[]>(FIXTURE_AGENCY_PROJECTS);
  const [tasks, setTasks] = React.useState<AgencyTask[]>(FIXTURE_AGENCY_TASKS);
  const [staff, setStaff] = React.useState<AgencyStaffMember[]>(FIXTURE_AGENCY_STAFF);
  const [servicePackages, setServicePackages] =
    React.useState<AgencyServicePackage[]>(FIXTURE_SERVICE_PACKAGES);
  const [proposals, setProposals] = React.useState<AgencyProposal[]>(FIXTURE_PROPOSALS);
  const [reports, setReports] = React.useState<AgencyReportRecord[]>(FIXTURE_AGENCY_REPORTS);
  const [assets, setAssets] = React.useState<AgencyAsset[]>(FIXTURE_AGENCY_ASSETS);
  const [notifications, setNotifications] =
    React.useState<AgencyNotification[]>(FIXTURE_AGENCY_NOTIFICATIONS);
  const [agencyProfile, setAgencyProfile] = React.useState(INITIAL_AGENCY_PROFILE);
  const [notificationPrefs, setNotificationPrefs] = React.useState(
    INITIAL_AGENCY_NOTIFICATION_PREFS,
  );

  const createClient = React.useCallback(
    (input: {
      name: string;
      industry: string;
      website: string;
      accountLead: string;
      servicePackageId: string;
      primaryContactName: string;
      primaryContactEmail: string;
    }): AgencyClient => {
      const slug = input.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const created: AgencyClient = {
        id: nextId('cli'),
        name: input.name,
        slug: slug || 'new-client',
        industry: input.industry,
        website: input.website || 'https://client.example',
        status: 'ONBOARDING',
        accountLead: input.accountLead,
        servicePackageId: input.servicePackageId,
        workspaceCount: 1,
        studioSlugs: ['seo-aeo', 'ai-writing', 'ai-research'],
        isolationMode: 'Row-Level Strict (Planned)',
        healthScore: 85,
        illustrativeCreditsUsed: 0,
        illustrativeCreditsCap: 2000,
        brandVoice: 'Executive, clear, structured',
        primaryContactName: input.primaryContactName,
        primaryContactEmail: input.primaryContactEmail,
        onboardingSteps: [
          {
            id: nextId('ob'),
            title: 'Provision isolated client workspace metadata',
            ownerRole: 'Account Director',
            completed: true,
            notes: 'Initialized in local preview',
          },
          {
            id: nextId('ob'),
            title: 'Upload brand voice & editorial standards',
            ownerRole: 'Content Lead',
            completed: false,
            notes: 'Pending kickoff',
          },
          {
            id: nextId('ob'),
            title: 'Run baseline 25-prompt AEO gap audit',
            ownerRole: 'AEO Strategist',
            completed: false,
            notes: 'Pending kickoff',
          },
          {
            id: nextId('ob'),
            title: 'Approve first 30-day delivery calendar',
            ownerRole: 'Client Sponsor',
            completed: false,
            notes: 'Pending kickoff',
          },
        ],
        updatedAt: 'Just now',
        isLocalPreview: true,
      };
      setClients((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateClient = React.useCallback((id: string, patch: Partial<AgencyClient>) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: 'Just now' } : c)),
    );
  }, []);

  const toggleOnboardingStep = React.useCallback((clientId: string, stepId: string) => {
    setClients((prev) =>
      prev.map((c) => {
        if (c.id !== clientId) return c;
        const nextSteps = c.onboardingSteps.map((s) =>
          s.id === stepId ? { ...s, completed: !s.completed } : s,
        );
        const allDone = nextSteps.every((s) => s.completed);
        const nextStatus: ClientStatus =
          allDone && c.status === 'ONBOARDING' ? 'ACTIVE' : c.status;
        return { ...c, onboardingSteps: nextSteps, status: nextStatus, updatedAt: 'Just now' };
      }),
    );
  }, []);

  const createProject = React.useCallback(
    (input: {
      clientId: string;
      name: string;
      summary: string;
      status: AgencyProjectStatus;
      owner: string;
      dueDate: string;
    }): AgencyProject => {
      const created: AgencyProject = {
        id: nextId('aproj'),
        clientId: input.clientId,
        name: input.name,
        summary: input.summary,
        status: input.status,
        owner: input.owner,
        dueDate: input.dueDate || '2026-10-30',
        progress: input.status === 'COMPLETED' ? 100 : 15,
        studioSlugs: ['seo-aeo', 'ai-writing'],
        milestones: [
          {
            id: nextId('ms'),
            title: 'Kickoff brief & deliverable checklist approved',
            dueDate: input.dueDate || '2026-10-15',
            completed: false,
          },
        ],
        updatedAt: 'Just now',
        isLocalPreview: true,
      };
      setProjects((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateProject = React.useCallback((id: string, patch: Partial<AgencyProject>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: 'Just now' } : p)),
    );
  }, []);

  const toggleProjectMilestone = React.useCallback((projectId: string, milestoneId: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const milestones = p.milestones.map((m) =>
          m.id === milestoneId ? { ...m, completed: !m.completed } : m,
        );
        const done = milestones.filter((m) => m.completed).length;
        const progress = milestones.length > 0 ? Math.round((done / milestones.length) * 100) : p.progress;
        return { ...p, milestones, progress, updatedAt: 'Just now' };
      }),
    );
  }, []);

  const createTask = React.useCallback(
    (input: {
      clientId: string;
      projectId: string;
      title: string;
      priority: AgencyTaskPriority;
      assigneeId: string;
      dueDate: string;
      effortHours: number;
    }): AgencyTask => {
      const created: AgencyTask = {
        id: nextId('atask'),
        ...input,
        status: 'TODO',
        isLocalPreview: true,
      };
      setTasks((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const cycleTaskStatus = React.useCallback((taskId: string) => {
    const order: AgencyTaskStatus[] = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const next = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: next };
      }),
    );
  }, []);

  const updateTaskStatus = React.useCallback((taskId: string, status: AgencyTaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status } : t)));
  }, []);

  const inviteStaffPreview = React.useCallback(
    (input: { name: string; email: string; role: AgencyStaffRole; specialty: string }) => {
      setStaff((prev) => [
        ...prev,
        {
          id: nextId('staff'),
          name: input.name,
          email: input.email,
          role: input.role,
          status: 'INVITED_PREVIEW',
          assignedClientIds: [],
          capacityPct: 25,
          specialty: input.specialty || 'Client Delivery & Strategy',
        },
      ]);
    },
    [],
  );

  const updateStaffAssignments = React.useCallback(
    (staffId: string, clientIds: string[], role?: AgencyStaffRole) => {
      setStaff((prev) =>
        prev.map((m) =>
          m.id === staffId
            ? {
                ...m,
                assignedClientIds: clientIds,
                role: role ?? m.role,
                capacityPct: Math.min(95, Math.max(20, clientIds.length * 28)),
              }
            : m,
        ),
      );
    },
    [],
  );

  const removeStaffPreview = React.useCallback((staffId: string) => {
    setStaff((prev) => prev.filter((m) => m.id !== staffId));
  }, []);

  const createServicePackage = React.useCallback(
    (input: {
      name: string;
      tierLabel: string;
      pricingLabel: 'TBD' | 'Custom Scope';
      cadence: string;
      summary: string;
      deliverables: string[];
    }): AgencyServicePackage => {
      const created: AgencyServicePackage = {
        id: nextId('pkg'),
        ...input,
        includedStudios: ['seo-aeo', 'ai-writing', 'ai-research'],
        activeClientCount: 0,
        isLocalPreview: true,
      };
      setServicePackages((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const createProposal = React.useCallback(
    (input: {
      clientId: string;
      title: string;
      servicePackageId: string;
      owner: string;
      markdownBody: string;
      deliverableHighlights: string[];
    }): AgencyProposal => {
      const created: AgencyProposal = {
        id: nextId('prop'),
        ...input,
        status: 'DRAFT',
        updatedAt: 'Just now',
        commercialLabel: 'Custom Scope (Pricing TBD)',
        isLocalPreview: true,
      };
      setProposals((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateProposalStatus = React.useCallback((id: string, status: ProposalStatus) => {
    setProposals((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status, updatedAt: 'Just now' } : p)),
    );
  }, []);

  const createReportPreview = React.useCallback(
    (input: {
      clientId: string;
      title: string;
      periodLabel: string;
      summary: string;
    }): AgencyReportRecord => {
      const created: AgencyReportRecord = {
        id: nextId('rep'),
        ...input,
        status: 'DRAFT',
        aeoReadinessIndex: 80,
        slaOnTimePct: 95,
        deliverablesCompleted: 6,
        updatedAt: 'Just now',
        isLocalPreview: true,
      };
      setReports((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const addPreviewAsset = React.useCallback(
    (asset: Omit<AgencyAsset, 'id' | 'isLocalPreview'>): AgencyAsset => {
      const created: AgencyAsset = { ...asset, id: nextId('aasset'), isLocalPreview: true };
      setAssets((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const deletePreviewAsset = React.useCallback((id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
  }, []);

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

  const updateAgencyProfile = React.useCallback(
    (patch: Partial<typeof INITIAL_AGENCY_PROFILE>) => {
      setAgencyProfile((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const updateNotificationPrefs = React.useCallback(
    (patch: Partial<typeof INITIAL_AGENCY_NOTIFICATION_PREFS>) => {
      setNotificationPrefs((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const value = React.useMemo<AgencyPreviewContextValue>(
    () => ({
      viewMode,
      setViewMode,
      selectedClientId,
      setSelectedClientId,
      clients,
      createClient,
      updateClient,
      toggleOnboardingStep,
      projects,
      createProject,
      updateProject,
      toggleProjectMilestone,
      tasks,
      createTask,
      cycleTaskStatus,
      updateTaskStatus,
      staff,
      inviteStaffPreview,
      updateStaffAssignments,
      removeStaffPreview,
      servicePackages,
      createServicePackage,
      proposals,
      createProposal,
      updateProposalStatus,
      reports,
      createReportPreview,
      assets,
      addPreviewAsset,
      deletePreviewAsset,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      activityFeed: FIXTURE_AGENCY_ACTIVITY,
      agencyProfile,
      updateAgencyProfile,
      notificationPrefs,
      updateNotificationPrefs,
    }),
    [
      viewMode,
      selectedClientId,
      clients,
      createClient,
      updateClient,
      toggleOnboardingStep,
      projects,
      createProject,
      updateProject,
      toggleProjectMilestone,
      tasks,
      createTask,
      cycleTaskStatus,
      updateTaskStatus,
      staff,
      inviteStaffPreview,
      updateStaffAssignments,
      removeStaffPreview,
      servicePackages,
      createServicePackage,
      proposals,
      createProposal,
      updateProposalStatus,
      reports,
      createReportPreview,
      assets,
      addPreviewAsset,
      deletePreviewAsset,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      agencyProfile,
      updateAgencyProfile,
      notificationPrefs,
      updateNotificationPrefs,
    ],
  );

  return <AgencyPreviewContext.Provider value={value}>{children}</AgencyPreviewContext.Provider>;
}

export function useAgencyPreview(): AgencyPreviewContextValue {
  const ctx = React.useContext(AgencyPreviewContext);
  if (!ctx) {
    throw new Error('useAgencyPreview must be used within AgencyPreviewProvider');
  }
  return ctx;
}
