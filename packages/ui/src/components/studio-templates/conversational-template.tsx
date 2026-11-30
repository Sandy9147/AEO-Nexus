'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Send,
  Bot,
  User,
  Copy,
  Check,
  Sparkles,
  Terminal,
} from 'lucide-react';

export interface ConversationalTemplateProps {
  studio: StudioDefinition;
  initialPromptStarters?: string[];
}

interface TraceEvent {
  action: string;
  toolCall: string;
  observation: string;
  result: string;
  approvalStatus: 'Not Required' | 'Approved' | 'Pending Review';
  status: 'Sample Preview' | 'Pending' | 'Error';
}

interface MessageItem {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  trace?: TraceEvent;
}

export function ConversationalWorkspaceTemplate({
  studio,
  initialPromptStarters = [
    'Analyze architectural tradeoffs between SSE and WebSockets for real-time streaming',
    'Review TypeScript schemas for multi-tenant database isolation',
    'Draft a structured research plan for competitive search visibility',
  ],
}: ConversationalTemplateProps) {
  const [messages, setMessages] = React.useState<MessageItem[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to **${studio.name}**.\n\nThis workspace is currently in **${studio.status.toUpperCase()}** status. Real-time foundation model streaming connects in subsequent development waves. You can test prompt composition, trace schema inspection, and session export below.`,
      timestamp: 'Session Initialized',
    },
  ]);
  const [inputPrompt, setInputPrompt] = React.useState('');
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<'Conversation' | 'Execution Trace' | 'Settings'>('Conversation');

  const handleSend = () => {
    if (!inputPrompt.trim()) return;

    const userText = inputPrompt;
    setInputPrompt('');

    const userMsg: MessageItem = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    // Honest preview notice without fabricated reasoning or fake metrics
    const previewAssistantMsg: MessageItem = {
      id: `assistant-${Date.now()}`,
      role: 'assistant',
      content: `**[Template Preview]** Prompt received: \`${userText}\`\n\n*Live model streaming and autonomous reasoning engines are in active development (Wave 1 MVP).* Check the **Execution Trace** tab to inspect the planned tool execution telemetry schema.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      trace: {
        action: 'Sample Action Preview',
        toolCall: `sample_tool_call(query="${userText.substring(0, 36)}...")`,
        observation: 'Sample observation schema (frontend preview only — no actual execution).',
        result: 'Sample result format (awaiting provider connection)',
        approvalStatus: 'Pending Review',
        status: 'Sample Preview',
      },
    };

    setMessages((prev) => [...prev, userMsg, previewAssistantMsg]);
  };

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleExport = () => {
    if (typeof window === 'undefined') return;
    const exportContent = messages
      .map((m) => `[${m.timestamp}] ${m.role.toUpperCase()}:\n${m.content}\n`)
      .join('\n---\n\n');
    const blob = new Blob([exportContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${studio.slug}-session.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab as 'Conversation' | 'Execution Trace' | 'Settings')}
        tabs={['Conversation', 'Execution Trace', 'Settings']}
        onActionClick={(actionId) => {
          if (actionId === 'new-chat') {
            setMessages([
              {
                id: `welcome-${Date.now()}`,
                role: 'assistant',
                content: `New session started for **${studio.name}**.`,
                timestamp: 'Just now',
              },
            ]);
          } else if (actionId === 'export-thread') {
            handleExport();
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Workspace Layout Template:</strong> Real-time model streaming connects via backend API in MVP release.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {activeTab === 'Conversation' && (
        <div className="flex-1 flex flex-col overflow-hidden max-w-4xl w-full mx-auto p-4 sm:p-6 justify-between">
          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.role !== 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-[#EFF7F5] border border-[#DCEFE9] text-[#087F75] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed space-y-2 ${
                    m.role === 'user'
                      ? 'bg-[#087F75] text-white rounded-tr-xs shadow-xs'
                      : 'bg-white border border-[#E6EBE9] text-[#17212B] rounded-tl-xs shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[10px] opacity-75 pb-1 border-b border-current/10">
                    <span className="font-semibold">{m.role === 'user' ? 'You' : studio.name}</span>
                    <span>{m.timestamp}</span>
                  </div>
                  <div className="whitespace-pre-wrap">{m.content}</div>

                  {m.role !== 'user' && (
                    <div className="pt-2 flex items-center gap-2 border-t border-[#E6EBE9]/60">
                      <button
                        type="button"
                        onClick={() => handleCopy(m.id, m.content)}
                        className="text-[11px] text-[#667085] hover:text-[#087F75] flex items-center gap-1"
                      >
                        {copiedId === m.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#16865D]" />
                            <span className="text-[#16865D]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
                {m.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-[#087F75]/10 text-[#087F75] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompt Starters */}
          <div className="pt-3 pb-2 flex items-center gap-1.5 overflow-x-auto">
            {initialPromptStarters.map((starter, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setInputPrompt(starter)}
                className="text-[11px] px-3 py-1 rounded-full bg-white border border-[#E6EBE9] text-[#667085] hover:border-[#087F75] hover:text-[#087F75] whitespace-nowrap transition shrink-0"
              >
                {starter}
              </button>
            ))}
          </div>

          {/* Prompt Input Box */}
          <div className="pt-2">
            <div className="relative bg-white border border-[#E6EBE9] rounded-2xl p-2 shadow-xs focus-within:ring-1 focus-within:ring-[#087F75] focus-within:border-[#087F75] transition">
              <textarea
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={`Ask ${studio.name} or type a command... (Press Enter to test UI dispatch)`}
                rows={2}
                className="w-full text-xs text-[#17212B] placeholder-[#667085] bg-transparent resize-none focus:outline-none px-2 py-1"
              />
              <div className="flex items-center justify-between pt-1 border-t border-[#E6EBE9]/60 px-2">
                <span className="text-[10px] text-[#667085]">
                  Shift+Enter for newline
                </span>
                <Button
                  size="sm"
                  onClick={handleSend}
                  disabled={!inputPrompt.trim()}
                  className="bg-[#087F75] hover:bg-[#06635B] text-white text-xs h-7 px-3 flex items-center gap-1.5"
                >
                  <span>Send</span>
                  <Send className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Execution Trace Tab (Sample Execution Trace Preview Schema) */}
      {activeTab === 'Execution Trace' && (
        <div className="flex-1 overflow-y-auto max-w-4xl w-full mx-auto p-4 sm:p-6 space-y-4">
          <div className="p-4 bg-white border border-[#E6EBE9] rounded-2xl shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#17212B]">
                <Terminal className="w-4 h-4 text-[#087F75]" />
                <span>Sample Execution Trace (Trace Preview)</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#EFF7F5] border border-[#DCEFE9] text-[#087F75] font-semibold">
                Illustrative Schema
              </span>
            </div>
            <p className="text-xs text-[#667085] leading-relaxed">
              <strong>Illustrative Frontend Data:</strong> The entries below represent the observable execution trace schema
              designed for future autonomous agent and tool invocation telemetry. No actual foundation model or tool call was executed.
              In accordance with AI governance rules, private internal chain-of-thought is never recorded or exposed.
            </p>
          </div>

          <div className="space-y-3">
            {messages.filter((m) => m.trace).length === 0 ? (
              <div className="p-8 text-center bg-white border border-[#E6EBE9] rounded-2xl text-xs text-[#667085]">
                No trace entries recorded yet. Send a prompt in the <strong>Conversation</strong> tab to inspect a sample trace preview.
              </div>
            ) : (
              messages
                .filter((m) => m.trace)
                .map((m, idx) => (
                  <div key={idx} className="bg-white border border-[#E6EBE9] rounded-2xl p-4 shadow-xs space-y-3 text-xs">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E6EBE9]">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#087F75]">Step {idx + 1}: {m.trace?.action}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-50 border border-amber-200 text-amber-800 font-medium">
                          {m.trace?.status}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#667085]">{m.timestamp}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-2.5 bg-[#FAFBFA] rounded-xl border border-[#E6EBE9]">
                        <span className="text-[10px] font-bold text-[#667085] uppercase">Tool Call</span>
                        <p className="font-mono text-[11px] text-[#17212B] mt-0.5">{m.trace?.toolCall}</p>
                      </div>
                      <div className="p-2.5 bg-[#FAFBFA] rounded-xl border border-[#E6EBE9]">
                        <span className="text-[10px] font-bold text-[#667085] uppercase">Observation</span>
                        <p className="text-[11px] text-[#17212B] mt-0.5">{m.trace?.observation}</p>
                      </div>
                    </div>
                    <div className="p-2.5 bg-[#EFF7F5] rounded-xl border border-[#DCEFE9] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-[#087F75] uppercase">Result</span>
                        <p className="text-xs text-[#17212B]">{m.trace?.result}</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9] text-[#087F75] font-semibold">
                        Approval: {m.trace?.approvalStatus}
                      </span>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'Settings' && (
        <div className="flex-1 overflow-y-auto max-w-2xl w-full mx-auto p-4 sm:p-6 space-y-4">
          <div className="bg-white border border-[#E6EBE9] rounded-2xl p-6 shadow-xs space-y-4 text-xs">
            <h3 className="font-bold text-sm text-[#17212B]">Studio Parameters & Presets</h3>
            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-[#17212B]">Target AI Engines</label>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {studio.supportedEngines.map((eng) => (
                    <span key={eng} className="px-2.5 py-1 rounded-lg bg-[#FAFBFA] border border-[#E6EBE9] text-[11px] text-[#667085]">
                      {eng}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-[#E6EBE9]">
                <label className="text-[11px] font-semibold text-[#17212B]">Estimated Usage Cost</label>
                <p className="text-xs text-[#087F75] font-semibold mt-0.5">{studio.defaultCreditsCost}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
