'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Sparkles,
  TrendingUp,
  Copy,
  Check,
} from 'lucide-react';

export interface CampaignMarketingTemplateProps {
  studio: StudioDefinition;
}

const CHANNELS = ['Meta & Instagram', 'Google Ads', 'LinkedIn B2B', 'TikTok & Shorts', 'X / Twitter'];

export function CampaignMarketingWorkspaceTemplate({
  studio,
}: CampaignMarketingTemplateProps) {
  const [selectedChannel, setSelectedChannel] = React.useState('Meta & Instagram');
  const [activeTab, setActiveTab] = React.useState('Campaign Creatives');
  const [headline, setHeadline] = React.useState('Unified AI Platform for Strategic Growth');
  const [copyText, setCopyText] = React.useState(
    'Consolidate multiple fragmented AI toolchains into 28 purpose-built studios under a single unified credit ledger.'
  );
  const [copied, setCopied] = React.useState(false);
  const [notification, setNotification] = React.useState<string | null>(null);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${headline}\n\n${copyText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNewCampaign = () => {
    setHeadline('New Campaign: Strategic Omnichannel Launch');
    setCopyText('');
    setNotification('Initialized new local campaign draft in preview mode.');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={['Campaign Creatives', 'Target Audience & Channels', 'Budget Allocation']}
        onActionClick={(actionId) => {
          if (actionId === 'new-campaign') {
            handleNewCampaign();
          } else if (actionId === 'export-ads') {
            handleCopy();
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Campaign & Marketing Template:</strong> Multi-channel creative staging and copy management. Ad account publishing connects in Wave 3.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {notification && (
        <div className="mx-4 sm:mx-6 mt-4 p-3 bg-white border border-[#DCEFE9] rounded-xl text-xs text-[#087F75] flex items-center justify-between shadow-xs">
          <span>{notification}</span>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-[11px] font-semibold hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Campaign Layout */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 max-w-5xl mx-auto w-full space-y-6">
        {/* Channel Selection Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CHANNELS.map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setSelectedChannel(ch)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
                selectedChannel === ch
                  ? 'bg-[#087F75] text-white shadow-xs font-semibold'
                  : 'bg-white border border-[#E6EBE9] text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75]'
              }`}
            >
              {ch}
            </button>
          ))}
        </div>

        {/* Creative Draft Card */}
        <div className="bg-white border border-[#E6EBE9] rounded-2xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E6EBE9] pb-3">
            <div>
              <h3 className="font-bold text-sm text-[#17212B]">Creative Copy Draft ({selectedChannel})</h3>
              <p className="text-xs text-[#667085]">Draft ad headlines and primary copy for cross-channel deployment.</p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCopy}
              className="text-xs h-8 px-3 border-[#E6EBE9] flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16865D]" />
                  <span className="text-[#16865D]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#087F75]" />
                  <span>Copy Payload</span>
                </>
              )}
            </Button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-[#17212B]">Campaign Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full mt-1 px-3 py-2 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-1 focus:ring-[#087F75]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#17212B]">Primary Body Copy</label>
              <textarea
                value={copyText}
                onChange={(e) => setCopyText(e.target.value)}
                rows={3}
                className="w-full mt-1 p-3 text-xs bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-[#17212B] focus:outline-none focus:ring-1 focus:ring-[#087F75]"
              />
            </div>
          </div>
        </div>

        {/* Campaign Target Benchmarks Banner */}
        <div className="p-4 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#17212B]">
            <TrendingUp className="w-4 h-4 text-[#087F75]" />
            <span>Target Metrics Architecture</span>
          </div>
          <p className="text-xs text-[#667085] leading-relaxed">
            Target performance thresholds (CTR, CPA, ROAS) will be calibrated against live Meta and Google Ads telemetry in Wave 3 marketing integrations.
          </p>
        </div>
      </div>
    </div>
  );
}
