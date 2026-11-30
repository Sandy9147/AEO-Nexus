'use client';

import * as React from 'react';
import { getStudioBySlug, StudioDefinition } from '../../studios/studio-registry';
import { ConversationalWorkspaceTemplate } from './conversational-template';
import { CreativeGenerationWorkspaceTemplate } from './creative-generation-template';
import { EditorWorkspaceTemplate } from './editor-template';
import { BuilderWorkspaceTemplate } from './builder-template';
import { ResearchIntelligenceWorkspaceTemplate } from './research-intelligence-template';
import { CampaignMarketingWorkspaceTemplate } from './campaign-marketing-template';
import { WorkflowWorkspaceTemplate } from './workflow-template';
import { BusinessManagementWorkspaceTemplate } from './business-management-template';

export * from './conversational-template';
export * from './creative-generation-template';
export * from './editor-template';
export * from './builder-template';
export * from './research-intelligence-template';
export * from './campaign-marketing-template';
export * from './workflow-template';
export * from './business-management-template';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  studioName: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Accessible Error Boundary for studio workspace templates.
 * Catches runtime rendering failures and provides accessible alert feedback with a retry action.
 */
export class TemplateErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    if (process.env.NODE_ENV !== 'production') {
      console.error(`[StudioWorkspaceDispatcher] Rendering error in ${this.props.studioName}:`, error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-12 text-center max-w-lg mx-auto space-y-4" role="alert" aria-live="assertive">
          <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 text-[#D9534F] flex items-center justify-center mx-auto text-xl font-bold">
            !
          </div>
          <h3 className="text-lg font-bold text-nexus-text">Failed to load workspace</h3>
          <p className="text-xs text-nexus-muted">
            An unexpected error occurred while rendering the workspace template for {this.props.studioName}.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-nexus-primary text-white hover:bg-nexus-primary-hover focus:outline-none focus:ring-2 focus:ring-nexus-primary"
          >
            Retry Loading
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export interface StudioWorkspaceDispatcherProps {
  slug: string;
}

function renderTemplateByStudio(studio: StudioDefinition) {
  switch (studio.templateType) {
    case 'conversational':
      return <ConversationalWorkspaceTemplate studio={studio} />;
    case 'creative-generation':
      return <CreativeGenerationWorkspaceTemplate studio={studio} />;
    case 'editor':
      return <EditorWorkspaceTemplate studio={studio} />;
    case 'builder':
      return <BuilderWorkspaceTemplate studio={studio} />;
    case 'research-intelligence':
      return <ResearchIntelligenceWorkspaceTemplate studio={studio} />;
    case 'campaign-marketing':
      return <CampaignMarketingWorkspaceTemplate studio={studio} />;
    case 'workflow':
      return <WorkflowWorkspaceTemplate studio={studio} />;
    case 'business-management':
      return <BusinessManagementWorkspaceTemplate studio={studio} />;
    default:
      return <ConversationalWorkspaceTemplate studio={studio} />;
  }
}

/**
 * Architectural Note on Template Loading:
 * Templates are statically imported and dispatched within `@aeo-nexus/ui`.
 * Because `@aeo-nexus/ui` is a shared source library directly transpiled by Next.js
 * applications rather than a standalone bundled package, dynamic code-splitting is deferred
 * to application route boundaries (e.g., dynamic Next.js page routes in `apps/customer-web`).
 * This avoids server/client boundary conflicts while ensuring robust static typechecking.
 */
export function StudioWorkspaceDispatcher({ slug }: StudioWorkspaceDispatcherProps) {
  const studio = getStudioBySlug(slug);

  if (!studio) {
    return (
      <div className="p-12 text-center max-w-md mx-auto space-y-4" role="alert">
        <h2 className="text-xl font-bold text-nexus-text">Studio Not Found</h2>
        <p className="text-xs text-nexus-muted">
          The requested studio slug <code className="text-nexus-primary font-mono">{slug}</code> is not registered in the 28-studio catalog.
        </p>
      </div>
    );
  }

  return (
    <TemplateErrorBoundary studioName={studio.name}>
      {renderTemplateByStudio(studio)}
    </TemplateErrorBoundary>
  );
}
