'use client';

import * as React from 'react';
import { getStudioBySlug } from '../../studios/studio-registry';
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

export interface StudioWorkspaceDispatcherProps {
  slug: string;
}

/**
 * Dynamically mounts the appropriate ergonomic studio template based on the studio's
 * registered templateType.
 */
export function StudioWorkspaceDispatcher({ slug }: StudioWorkspaceDispatcherProps) {
  const studio = getStudioBySlug(slug);

  if (!studio) {
    return (
      <div className="p-12 text-center max-w-md mx-auto space-y-4">
        <h2 className="text-xl font-bold text-nexus-text">Studio Not Found</h2>
        <p className="text-xs text-nexus-muted">
          The requested studio slug <code className="text-nexus-primary">{slug}</code> is not registered in the 28-studio catalog.
        </p>
      </div>
    );
  }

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
