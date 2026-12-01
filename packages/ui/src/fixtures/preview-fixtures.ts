/**
 * AEO Nexus Frontend-First Local Preview Fixtures & Disclosure Helpers
 *
 * BOUNDARY RULE:
 * These fixtures exist strictly to render complete, interactive UI states during
 * frontend-first development before corresponding backend modules are live.
 * They are completely separate from `@aeo-nexus/api-client` and must always be
 * presented transparently as local preview data.
 */

export const PREVIEW_DATA_BADGE_LABEL = 'Local Preview Data';

export const PREVIEW_DATA_DISCLOSURE =
  'Displaying isolated local frontend preview data. Backend persistence and live provider execution will connect after frontend acceptance.';

export interface PreviewWorkspaceSummary {
  id: string;
  name: string;
  slug: string;
  role: 'WORKSPACE_OWNER' | 'WORKSPACE_ADMIN' | 'WORKSPACE_MANAGER' | 'EDITOR' | 'VIEWER';
  plan: 'Starter' | 'Growth' | 'Enterprise';
  creditsRemaining: number;
  creditsLimit: number;
  isLocalPreview: true;
}

export const PREVIEW_WORKSPACES: PreviewWorkspaceSummary[] = [
  {
    id: 'preview-ws-acme',
    name: 'Acme Growth Studio',
    slug: 'acme-growth',
    role: 'WORKSPACE_OWNER',
    plan: 'Growth',
    creditsRemaining: 1840,
    creditsLimit: 2500,
    isLocalPreview: true,
  },
  {
    id: 'preview-ws-northstar',
    name: 'Northstar Commerce',
    slug: 'northstar-commerce',
    role: 'WORKSPACE_ADMIN',
    plan: 'Enterprise',
    creditsRemaining: 9420,
    creditsLimit: 10000,
    isLocalPreview: true,
  },
];

export interface PreviewActivityEntry {
  id: string;
  actor: string;
  action: string;
  target: string;
  timestampLabel: string;
  category: 'studio' | 'project' | 'governance' | 'billing';
  isLocalPreview: true;
}

export const PREVIEW_ACTIVITY_FEED: PreviewActivityEntry[] = [
  {
    id: 'act-preview-1',
    actor: 'Maya Lin',
    action: 'drafted Q3 AEO visibility dossier in',
    target: 'SEO & AEO Intelligence Studio',
    timestampLabel: '12m ago',
    category: 'studio',
    isLocalPreview: true,
  },
  {
    id: 'act-preview-2',
    actor: 'David Ortiz',
    action: 'moved landing page redesign to review in',
    target: 'Q3 Product Launch',
    timestampLabel: '48m ago',
    category: 'project',
    isLocalPreview: true,
  },
  {
    id: 'act-preview-3',
    actor: 'Priya Nair',
    action: 'updated workspace monthly budget alert in',
    target: 'Workspace Governance',
    timestampLabel: '2h ago',
    category: 'governance',
    isLocalPreview: true,
  },
];

export function createLocalPreviewId(prefix: string): string {
  return `${prefix}-preview-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}
