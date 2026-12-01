'use client';

import * as React from 'react';
import {
  CustomerAsset,
  CustomerAssetFolder,
  CustomerNotification,
  CustomerProject,
  CustomerWorkflow,
  CustomerWorkspace,
  DeviceSessionFixture,
  FIXTURE_ACTIVITY,
  FIXTURE_ASSETS,
  FIXTURE_FOLDERS,
  FIXTURE_KNOWLEDGE_DOCS,
  FIXTURE_NOTIFICATIONS,
  FIXTURE_PROJECTS,
  FIXTURE_SESSIONS,
  FIXTURE_TEAM_MEMBERS,
  FIXTURE_WORKFLOWS,
  FIXTURE_WORKFLOW_RUNS,
  FIXTURE_WORKSPACES,
  INITIAL_NOTIFICATION_PREFS,
  INITIAL_USER_PROFILE,
  KnowledgeDocument,
  PreviewViewMode,
  ProjectStatus,
  ProjectTaskItem,
  TeamMemberFixture,
  WorkflowNodeItem,
} from '../fixtures/customer-fixtures';

export interface OnboardingPreviewState {
  businessName: string;
  industry: string;
  teamSize: string;
  goals: string[];
  brandVoice: string;
  primaryColor: string;
  completedSteps: string[];
}

interface CustomerPreviewContextValue {
  viewMode: PreviewViewMode;
  setViewMode: (mode: PreviewViewMode) => void;

  workspaces: CustomerWorkspace[];
  activeWorkspace: CustomerWorkspace;
  switchWorkspace: (id: string) => void;
  updateActiveWorkspace: (patch: Partial<CustomerWorkspace>) => void;

  projects: CustomerProject[];
  createProject: (input: {
    name: string;
    summary: string;
    status: ProjectStatus;
    dueDate: string;
    tags: string[];
    studioSlugs: string[];
  }) => CustomerProject;
  updateProject: (id: string, patch: Partial<CustomerProject>) => void;
  archiveProject: (id: string) => void;
  addProjectTask: (projectId: string, task: Omit<ProjectTaskItem, 'id'>) => void;
  cycleProjectTaskStatus: (projectId: string, taskId: string) => void;

  favoriteStudioSlugs: string[];
  recentStudioSlugs: string[];
  toggleFavoriteStudio: (slug: string) => void;
  recordStudioVisit: (slug: string) => void;

  folders: CustomerAssetFolder[];
  assets: CustomerAsset[];
  createFolder: (name: string, description: string) => CustomerAssetFolder;
  addPreviewAsset: (asset: Omit<CustomerAsset, 'id' | 'isLocalPreview'>) => CustomerAsset;
  deletePreviewAsset: (id: string) => void;

  knowledgeDocs: KnowledgeDocument[];
  createKnowledgeDoc: (
    doc: Omit<KnowledgeDocument, 'id' | 'version' | 'updatedAt' | 'isLocalPreview'>,
  ) => KnowledgeDocument;
  updateKnowledgeDoc: (id: string, patch: Partial<KnowledgeDocument>) => void;
  deleteKnowledgeDoc: (id: string) => void;

  workflows: CustomerWorkflow[];
  workflowRuns: typeof FIXTURE_WORKFLOW_RUNS;
  createWorkflow: (input: {
    name: string;
    description: string;
    category: string;
    nodes: WorkflowNodeItem[];
  }) => CustomerWorkflow;
  updateWorkflow: (id: string, patch: Partial<CustomerWorkflow>) => void;

  notifications: CustomerNotification[];
  unreadCount: number;
  markNotificationRead: (id: string, read?: boolean) => void;
  markAllNotificationsRead: () => void;
  activityFeed: typeof FIXTURE_ACTIVITY;

  profile: typeof INITIAL_USER_PROFILE;
  updateProfile: (patch: Partial<typeof INITIAL_USER_PROFILE>) => void;
  notificationPrefs: typeof INITIAL_NOTIFICATION_PREFS;
  updateNotificationPrefs: (patch: Partial<typeof INITIAL_NOTIFICATION_PREFS>) => void;
  teamMembers: TeamMemberFixture[];
  inviteMemberPreview: (email: string, role: TeamMemberFixture['role']) => void;
  updateMemberRolePreview: (id: string, role: TeamMemberFixture['role']) => void;
  removeMemberPreview: (id: string) => void;
  sessions: DeviceSessionFixture[];
  revokeSessionPreview: (id: string) => void;

  onboarding: OnboardingPreviewState;
  updateOnboarding: (patch: Partial<OnboardingPreviewState>) => void;
}

const CustomerPreviewContext = React.createContext<CustomerPreviewContextValue | undefined>(
  undefined,
);

let localSeq = 1000;
function nextLocalId(prefix: string): string {
  localSeq += 1;
  return `${prefix}-local-${localSeq}`;
}

export function CustomerPreviewProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = React.useState<PreviewViewMode>('populated');
  const [workspaces, setWorkspaces] = React.useState<CustomerWorkspace[]>(FIXTURE_WORKSPACES);
  const [activeWorkspaceId, setActiveWorkspaceId] = React.useState<string>(FIXTURE_WORKSPACES[0].id);

  const [projects, setProjects] = React.useState<CustomerProject[]>(FIXTURE_PROJECTS);
  const [favoriteStudioSlugs, setFavoriteStudioSlugs] = React.useState<string[]>([
    'ai-chat',
    'seo-aeo',
    'ai-writing',
    'business-os',
  ]);
  const [recentStudioSlugs, setRecentStudioSlugs] = React.useState<string[]>([
    'seo-aeo',
    'ai-writing',
    'ai-agents',
    'business-os',
  ]);

  const [folders, setFolders] = React.useState<CustomerAssetFolder[]>(FIXTURE_FOLDERS);
  const [assets, setAssets] = React.useState<CustomerAsset[]>(FIXTURE_ASSETS);
  const [knowledgeDocs, setKnowledgeDocs] =
    React.useState<KnowledgeDocument[]>(FIXTURE_KNOWLEDGE_DOCS);
  const [workflows, setWorkflows] = React.useState<CustomerWorkflow[]>(FIXTURE_WORKFLOWS);
  const [notifications, setNotifications] =
    React.useState<CustomerNotification[]>(FIXTURE_NOTIFICATIONS);

  const [profile, setProfile] = React.useState(INITIAL_USER_PROFILE);
  const [notificationPrefs, setNotificationPrefs] = React.useState(INITIAL_NOTIFICATION_PREFS);
  const [teamMembers, setTeamMembers] = React.useState<TeamMemberFixture[]>(FIXTURE_TEAM_MEMBERS);
  const [sessions, setSessions] = React.useState<DeviceSessionFixture[]>(FIXTURE_SESSIONS);
  const [onboarding, setOnboarding] = React.useState<OnboardingPreviewState>({
    businessName: 'Acme Growth Studio',
    industry: 'B2B SaaS',
    teamSize: '11–50 team members',
    goals: ['Improve AEO & search visibility', 'Consolidate AI content & research workflows'],
    brandVoice: 'Executive, clear, evidence-backed',
    primaryColor: '#087F75',
    completedSteps: ['business'],
  });

  const activeWorkspace = React.useMemo(
    () => workspaces.find((w) => w.id === activeWorkspaceId) ?? workspaces[0],
    [workspaces, activeWorkspaceId],
  );

  const switchWorkspace = React.useCallback((id: string) => {
    setActiveWorkspaceId(id);
  }, []);

  const updateActiveWorkspace = React.useCallback(
    (patch: Partial<CustomerWorkspace>) => {
      setWorkspaces((prev) =>
        prev.map((w) => (w.id === activeWorkspace.id ? { ...w, ...patch } : w)),
      );
    },
    [activeWorkspace.id],
  );

  const createProject = React.useCallback(
    (input: {
      name: string;
      summary: string;
      status: ProjectStatus;
      dueDate: string;
      tags: string[];
      studioSlugs: string[];
    }): CustomerProject => {
      const created: CustomerProject = {
        id: nextLocalId('proj'),
        workspaceId: activeWorkspace.id,
        name: input.name,
        summary: input.summary,
        status: input.status,
        owner: `${profile.firstName} ${profile.lastName}`,
        dueDate: input.dueDate || '2026-10-30',
        progress: input.status === 'COMPLETED' ? 100 : 10,
        tags: input.tags,
        studioSlugs: input.studioSlugs,
        assetIds: [],
        tasks: [],
        activity: [
          {
            id: nextLocalId('pa'),
            actor: `${profile.firstName} ${profile.lastName}`,
            summary: 'Created project in local frontend preview state.',
            timestamp: 'Just now',
          },
        ],
        updatedAt: 'Just now',
        isLocalPreview: true,
      };
      setProjects((prev) => [created, ...prev]);
      return created;
    },
    [activeWorkspace.id, profile.firstName, profile.lastName],
  );

  const updateProject = React.useCallback((id: string, patch: Partial<CustomerProject>) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch, updatedAt: 'Just now' } : p)),
    );
  }, []);

  const archiveProject = React.useCallback((id: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'ARCHIVED', updatedAt: 'Just now' } : p)),
    );
  }, []);

  const addProjectTask = React.useCallback(
    (projectId: string, task: Omit<ProjectTaskItem, 'id'>) => {
      const nextTask: ProjectTaskItem = { ...task, id: nextLocalId('task') };
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId ? { ...p, tasks: [nextTask, ...p.tasks], updatedAt: 'Just now' } : p,
        ),
      );
    },
    [],
  );

  const cycleProjectTaskStatus = React.useCallback((projectId: string, taskId: string) => {
    const order: ProjectTaskItem['status'][] = ['TODO', 'IN_PROGRESS', 'DONE'];
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const tasks = p.tasks.map((t) => {
          if (t.id !== taskId) return t;
          const next = order[(order.indexOf(t.status) + 1) % order.length];
          return { ...t, status: next };
        });
        const doneCount = tasks.filter((t) => t.status === 'DONE').length;
        const progress = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : p.progress;
        return { ...p, tasks, progress, updatedAt: 'Just now' };
      }),
    );
  }, []);

  const toggleFavoriteStudio = React.useCallback((slug: string) => {
    setFavoriteStudioSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev],
    );
  }, []);

  const recordStudioVisit = React.useCallback((slug: string) => {
    setRecentStudioSlugs((prev) => [slug, ...prev.filter((s) => s !== slug)].slice(0, 6));
  }, []);

  const createFolder = React.useCallback((name: string, description: string) => {
    const folder: CustomerAssetFolder = {
      id: nextLocalId('folder'),
      name,
      description,
      updatedAt: 'Just now',
    };
    setFolders((prev) => [folder, ...prev]);
    return folder;
  }, []);

  const addPreviewAsset = React.useCallback(
    (asset: Omit<CustomerAsset, 'id' | 'isLocalPreview'>): CustomerAsset => {
      const created: CustomerAsset = {
        ...asset,
        id: nextLocalId('asset'),
        isLocalPreview: true,
      };
      setAssets((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const deletePreviewAsset = React.useCallback((id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const createKnowledgeDoc = React.useCallback(
    (
      doc: Omit<KnowledgeDocument, 'id' | 'version' | 'updatedAt' | 'isLocalPreview'>,
    ): KnowledgeDocument => {
      const created: KnowledgeDocument = {
        ...doc,
        id: nextLocalId('doc'),
        version: 1,
        updatedAt: 'Just now',
        isLocalPreview: true,
      };
      setKnowledgeDocs((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateKnowledgeDoc = React.useCallback((id: string, patch: Partial<KnowledgeDocument>) => {
    setKnowledgeDocs((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, ...patch, version: d.version + 1, updatedAt: 'Just now' } : d,
      ),
    );
  }, []);

  const deleteKnowledgeDoc = React.useCallback((id: string) => {
    setKnowledgeDocs((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const createWorkflow = React.useCallback(
    (input: {
      name: string;
      description: string;
      category: string;
      nodes: WorkflowNodeItem[];
    }): CustomerWorkflow => {
      const triggerNode = input.nodes.find((n) => n.kind === 'trigger');
      const created: CustomerWorkflow = {
        id: nextLocalId('wf'),
        name: input.name,
        description: input.description,
        category: input.category,
        status: 'DRAFT',
        triggerLabel: triggerNode?.title ?? 'Manual Trigger (Preview)',
        updatedAt: 'Just now',
        nodes: input.nodes,
        isLocalPreview: true,
      };
      setWorkflows((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const updateWorkflow = React.useCallback((id: string, patch: Partial<CustomerWorkflow>) => {
    setWorkflows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, ...patch, updatedAt: 'Just now' } : w)),
    );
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

  const updateProfile = React.useCallback((patch: Partial<typeof INITIAL_USER_PROFILE>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateNotificationPrefs = React.useCallback(
    (patch: Partial<typeof INITIAL_NOTIFICATION_PREFS>) => {
      setNotificationPrefs((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const inviteMemberPreview = React.useCallback(
    (email: string, role: TeamMemberFixture['role']) => {
      const nameGuess = email.split('@')[0].replace(/[._-]+/g, ' ');
      const formattedName = nameGuess
        .split(' ')
        .map((p) => (p ? p[0].toUpperCase() + p.slice(1) : ''))
        .join(' ');
      setTeamMembers((prev) => [
        ...prev,
        {
          id: nextLocalId('mem'),
          name: formattedName || 'Invited Member',
          email,
          role,
          status: 'INVITED_PREVIEW',
          lastActive: 'Local preview invite',
        },
      ]);
    },
    [],
  );

  const updateMemberRolePreview = React.useCallback(
    (id: string, role: TeamMemberFixture['role']) => {
      setTeamMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
    },
    [],
  );

  const removeMemberPreview = React.useCallback((id: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const revokeSessionPreview = React.useCallback((id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const updateOnboarding = React.useCallback((patch: Partial<OnboardingPreviewState>) => {
    setOnboarding((prev) => ({ ...prev, ...patch }));
  }, []);

  const value = React.useMemo<CustomerPreviewContextValue>(
    () => ({
      viewMode,
      setViewMode,
      workspaces,
      activeWorkspace,
      switchWorkspace,
      updateActiveWorkspace,
      projects,
      createProject,
      updateProject,
      archiveProject,
      addProjectTask,
      cycleProjectTaskStatus,
      favoriteStudioSlugs,
      recentStudioSlugs,
      toggleFavoriteStudio,
      recordStudioVisit,
      folders,
      assets,
      createFolder,
      addPreviewAsset,
      deletePreviewAsset,
      knowledgeDocs,
      createKnowledgeDoc,
      updateKnowledgeDoc,
      deleteKnowledgeDoc,
      workflows,
      workflowRuns: FIXTURE_WORKFLOW_RUNS,
      createWorkflow,
      updateWorkflow,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      activityFeed: FIXTURE_ACTIVITY,
      profile,
      updateProfile,
      notificationPrefs,
      updateNotificationPrefs,
      teamMembers,
      inviteMemberPreview,
      updateMemberRolePreview,
      removeMemberPreview,
      sessions,
      revokeSessionPreview,
      onboarding,
      updateOnboarding,
    }),
    [
      viewMode,
      workspaces,
      activeWorkspace,
      switchWorkspace,
      updateActiveWorkspace,
      projects,
      createProject,
      updateProject,
      archiveProject,
      addProjectTask,
      cycleProjectTaskStatus,
      favoriteStudioSlugs,
      recentStudioSlugs,
      toggleFavoriteStudio,
      recordStudioVisit,
      folders,
      assets,
      createFolder,
      addPreviewAsset,
      deletePreviewAsset,
      knowledgeDocs,
      createKnowledgeDoc,
      updateKnowledgeDoc,
      deleteKnowledgeDoc,
      workflows,
      createWorkflow,
      updateWorkflow,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      profile,
      updateProfile,
      notificationPrefs,
      updateNotificationPrefs,
      teamMembers,
      inviteMemberPreview,
      updateMemberRolePreview,
      removeMemberPreview,
      sessions,
      revokeSessionPreview,
      onboarding,
      updateOnboarding,
    ],
  );

  return (
    <CustomerPreviewContext.Provider value={value}>{children}</CustomerPreviewContext.Provider>
  );
}

export function useCustomerPreview(): CustomerPreviewContextValue {
  const ctx = React.useContext(CustomerPreviewContext);
  if (!ctx) {
    throw new Error('useCustomerPreview must be used within CustomerPreviewProvider');
  }
  return ctx;
}
