'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Monitor,
  Tablet,
  Smartphone,
  Code,
  Eye,
  Layers,
  Sparkles,
} from 'lucide-react';

export interface BuilderTemplateProps {
  studio: StudioDefinition;
}

export function BuilderWorkspaceTemplate({ studio }: BuilderTemplateProps) {
  const [deviceMode, setDeviceMode] = React.useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [viewMode, setViewMode] = React.useState<'preview' | 'code'>('preview');
  const [notice, setNotice] = React.useState<string | null>(null);

  const blocks = [
    { id: 'hero', name: 'Hero Header Section', type: 'Header & CTA' },
    { id: 'features', name: 'Studio Capabilities Grid', type: 'Feature Matrix' },
    { id: 'metrics', name: 'Performance Indicators', type: 'Metrics Row' },
    { id: 'pricing', name: 'Subscription Tier Cards', type: 'Commerce Component' },
  ];

  const handlePublishClick = () => {
    setNotice(
      `Staging pipeline integration is planned for Wave 2/3. Viewport and layout preview are active.`
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        tabs={['Visual Canvas', 'Component Architecture', 'Deployments']}
        onActionClick={(actionId) => {
          if (actionId === 'publish-site' || actionId === 'compile-app' || actionId === 'run-sandbox') {
            handlePublishClick();
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Builder Workspace Template:</strong> Responsive multi-device viewport testing. Code compilation & live hosting engines connect in subsequent phases.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {notice && (
        <div className="mx-4 sm:mx-6 mt-4 p-3 bg-white border border-[#DCEFE9] rounded-xl text-xs text-[#087F75] flex items-center justify-between shadow-xs">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[11px] font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top Device & View Toolbar */}
      <div className="px-4 py-2 border-b border-[#E6EBE9] bg-white flex items-center justify-between text-xs">
        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl p-1">
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            className={`p-1.5 rounded-lg transition ${
              deviceMode === 'desktop'
                ? 'bg-white shadow-xs text-[#087F75] font-semibold'
                : 'text-[#667085] hover:text-[#17212B]'
            }`}
            title="Desktop 100% Viewport"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('tablet')}
            className={`p-1.5 rounded-lg transition ${
              deviceMode === 'tablet'
                ? 'bg-white shadow-xs text-[#087F75] font-semibold'
                : 'text-[#667085] hover:text-[#17212B]'
            }`}
            title="Tablet 768px Viewport"
          >
            <Tablet className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            className={`p-1.5 rounded-lg transition ${
              deviceMode === 'mobile'
                ? 'bg-white shadow-xs text-[#087F75] font-semibold'
                : 'text-[#667085] hover:text-[#17212B]'
            }`}
            title="Mobile 375px Viewport"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* View Mode (Preview vs Component Schema) */}
        <div className="flex items-center gap-1 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl p-1">
          <button
            type="button"
            onClick={() => setViewMode('preview')}
            className={`px-3 py-1 rounded-lg transition text-xs flex items-center gap-1.5 ${
              viewMode === 'preview'
                ? 'bg-white shadow-xs text-[#087F75] font-semibold'
                : 'text-[#667085] hover:text-[#17212B]'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>Interactive Viewport</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('code')}
            className={`px-3 py-1 rounded-lg transition text-xs flex items-center gap-1.5 ${
              viewMode === 'code'
                ? 'bg-white shadow-xs text-[#087F75] font-semibold'
                : 'text-[#667085] hover:text-[#17212B]'
            }`}
          >
            <Code className="w-3 h-3" />
            <span>Component Schema</span>
          </button>
        </div>

        {/* Staging Action (Clean, unsimulated) */}
        <Button
          size="sm"
          onClick={handlePublishClick}
          className="text-xs h-7 px-3 bg-[#087F75] hover:bg-[#06635B] text-white"
        >
          <span>Staging Deployment (Planned)</span>
        </Button>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Component Hierarchy Tree Sidebar */}
        <aside className="w-64 border-r border-[#E6EBE9] bg-white p-4 hidden md:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#17212B]">
              <span className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#087F75]" />
                <span>Components ({blocks.length})</span>
              </span>
            </div>
            <div className="space-y-1.5">
              {blocks.map((block) => (
                <div
                  key={block.id}
                  className="p-2.5 rounded-xl border border-[#E6EBE9] bg-[#FAFBFA] hover:border-[#087F75]/40 transition text-xs"
                >
                  <div className="font-semibold text-[#17212B]">{block.name}</div>
                  <div className="text-[10px] text-[#667085] mt-0.5">{block.type}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-xs space-y-1">
            <span className="text-[10px] text-[#667085] font-bold uppercase">Target Platform</span>
            <p className="text-xs font-semibold text-[#17212B]">{studio.name}</p>
          </div>
        </aside>

        {/* Viewport Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start bg-[#FAFBFA]">
          <div
            className={`transition-all duration-200 w-full ${
              deviceMode === 'desktop'
                ? 'max-w-5xl'
                : deviceMode === 'tablet'
                ? 'max-w-2xl'
                : 'max-w-xs'
            }`}
          >
            {viewMode === 'preview' ? (
              <div className="bg-white border border-[#E6EBE9] rounded-2xl shadow-xs overflow-hidden min-h-[500px] flex flex-col">
                <div className="px-4 py-2 bg-[#FAFBFA] border-b border-[#E6EBE9] flex items-center justify-between text-[11px] text-[#667085]">
                  <span>Viewport: {deviceMode.toUpperCase()}</span>
                  <span>Rendering Container Preview</span>
                </div>
                <div className="p-8 space-y-8 flex-1 flex flex-col justify-center items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#EFF7F5] border border-[#DCEFE9] text-[#087F75] flex items-center justify-center font-bold">
                    {studio.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h2 className="text-xl font-bold text-[#17212B]">
                      {studio.name} Interactive Canvas
                    </h2>
                    <p className="text-xs text-[#667085] leading-relaxed">
                      {studio.tagline}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 w-full max-w-md text-left text-xs">
                    {blocks.map((b) => (
                      <div key={b.id} className="p-3 border border-[#E6EBE9] rounded-xl bg-[#FAFBFA]">
                        <p className="font-semibold text-[#17212B]">{b.name}</p>
                        <p className="text-[10px] text-[#667085]">{b.type}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#17212B] text-slate-200 rounded-2xl p-6 font-mono text-xs overflow-x-auto shadow-md">
                <pre>{JSON.stringify({ studio: studio.slug, template: studio.templateType, blocks }, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
