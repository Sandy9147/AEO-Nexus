'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Search,
  ShieldCheck,
  Sparkles,
  CheckCircle,
} from 'lucide-react';

export interface ResearchIntelligenceTemplateProps {
  studio: StudioDefinition;
}

export function ResearchIntelligenceWorkspaceTemplate({
  studio,
}: ResearchIntelligenceTemplateProps) {
  const [query, setQuery] = React.useState('');
  const [activeTab, setActiveTab] = React.useState('Dossier Synthesis');
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null);

  const dossierSections = [
    { title: 'Executive Summary', desc: 'Core synthesis of findings across verified domain citations.' },
    { title: 'Market Trends & Competitive Signals', desc: 'Emergent market shifts and capability benchmarks.' },
    { title: 'AEO Visibility & Entity Positioning', desc: 'Answer engine crawl and structured citation presence.' },
    { title: 'Strategic Recommendations', desc: 'Actionable steps for engineering and marketing execution.' },
  ];

  const handleRunQuery = () => {
    if (!query.trim()) return;
    setStatusMessage(
      `Research Query Preview: "${query}". Live external web crawl and autonomous citation extraction connect in Wave 1 MVP. No external queries were executed.`
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={['Dossier Synthesis', 'Citation Sources', 'Entity Matrix']}
        onActionClick={(actionId) => {
          if (actionId === 'new-research' || actionId === 'run-audit' || actionId === 'query-data') {
            handleRunQuery();
          } else if (actionId === 'export-dossier' || actionId === 'export-report' || actionId === 'export-csv') {
            setStatusMessage('Dossier export schema prepared for PDF/Markdown download.');
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Research & Intelligence Template:</strong> Schema and dossier structure preview. Live web crawling connects in MVP release.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {statusMessage && (
        <div className="mx-4 sm:mx-6 mt-4 p-3 bg-white border border-[#DCEFE9] rounded-xl text-xs text-[#087F75] flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#16865D] shrink-0" />
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="text-[11px] font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Search & Query Bar */}
      <div className="p-4 bg-white border-b border-[#E6EBE9]">
        <div className="max-w-4xl mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#667085]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRunQuery();
              }}
              placeholder={`Enter research topic, brand URL, or query for ${studio.name}...`}
              className="w-full pl-9 pr-4 py-2.5 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] placeholder-[#667085] focus:outline-none focus:ring-1 focus:ring-[#087F75] focus:border-[#087F75] transition"
            />
          </div>
          <Button
            size="sm"
            onClick={handleRunQuery}
            disabled={!query.trim()}
            className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs px-4"
          >
            <span>Preview Investigation Schema</span>
          </Button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-5xl mx-auto w-full space-y-6">
        {/* Dossier Structure Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085]">
              Structured Dossier Framework
            </h3>
            <span className="text-[11px] text-[#667085]">Schema Target: 4 Sections</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dossierSections.map((sec, i) => (
              <div key={i} className="p-4 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#EFF7F5] text-[#087F75] text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <h4 className="font-semibold text-xs text-[#17212B]">{sec.title}</h4>
                </div>
                <p className="text-xs text-[#667085] leading-relaxed pl-8">{sec.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Source Citations Schema Panel */}
        <div className="p-5 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[#E6EBE9] pb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#17212B]">
              <ShieldCheck className="w-4 h-4 text-[#087F75]" />
              <span>Citations & Verification Pipeline</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAFBFA] border border-[#E6EBE9] text-[#667085]">
              Live SerpAPI Pipeline: Planned Wave 1
            </span>
          </div>
          <p className="text-xs text-[#667085] leading-relaxed">
            During autonomous execution, retrieved web domains undergo programmatic parsing, authority checking, and citation extraction. Source URLs are anchored directly into output statements with verifiable citations.
          </p>
        </div>
      </div>
    </div>
  );
}
