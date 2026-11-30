'use client';

import * as React from 'react';
import { StudioDefinition } from '../../studios/studio-registry';
import { StudioWorkspaceHeader } from '../studio-workspace-header';
import { Button } from '../button';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Code,
  Sparkles,
  ListTree,
  Download,
} from 'lucide-react';

export interface EditorTemplateProps {
  studio: StudioDefinition;
}

export function EditorWorkspaceTemplate({ studio }: EditorTemplateProps) {
  const [content, setContent] = React.useState(
    `# Strategic Framework for AI Answer Engine Optimization (AEO)\n\nIn modern enterprise software, the boundary between generative synthesis and static data retrieval has dissolved. Organizations require unified platforms capable of cross-modal generation—spanning copy, visuals, live software, and autonomous workflows.\n\n## 1. Problem Statement\nTraditional marketing and software teams operate across fragmented toolchains. A single campaign requires multiple distinct SaaS subscriptions.\n\n## 2. Architectural Paradigm\nAEO Nexus consolidates these discrete capabilities into 28 purpose-built studios operating atop a shared multi-tenant engine and unified credit ledger.`
  );
  const [activeTab, setActiveTab] = React.useState('Editor');
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  // Dynamic live metrics calculated from actual content
  const metrics = React.useMemo(() => {
    const text = content.trim();
    const words = text ? text.split(/\s+/).length : 0;
    const chars = text.length;
    const readingTimeMins = Math.max(1, Math.ceil(words / 225));
    return { words, chars, readingTimeMins };
  }, [content]);

  // Derive living outline from headings in content
  const outline = React.useMemo(() => {
    const lines = content.split('\n');
    const headings: string[] = [];
    for (const line of lines) {
      if (line.startsWith('# ') || line.startsWith('## ') || line.startsWith('### ')) {
        headings.push(line.replace(/^#+\s*/, ''));
      }
    }
    return headings.length > 0 ? headings : ['Document Overview'];
  }, [content]);

  const insertFormatting = (prefix: string, suffix: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const replacement = `${prefix}${selectedText || 'text'}${suffix}`;

    const newContent = content.substring(0, start) + replacement + content.substring(end);
    setContent(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + replacement.length - suffix.length);
    }, 0);
  };

  const handleExportMarkdown = () => {
    if (typeof window === 'undefined') return;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${studio.slug}-document.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-nexus-bg">
      <StudioWorkspaceHeader
        studio={studio}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabs={['Editor', 'Document Outline', 'Export']}
        onActionClick={(actionId) => {
          if (actionId === 'new-doc' || actionId === 'new-chapter') {
            setContent('# New Document\n\nStart typing your content here...');
          } else if (actionId === 'export-doc' || actionId === 'export-tokens' || actionId === 'compile-book') {
            handleExportMarkdown();
          }
        }}
      />

      {/* Notice Banner */}
      <div className="px-4 py-2 bg-[#EFF7F5] border-b border-[#DCEFE9] flex items-center justify-between text-xs text-[#087F75]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            <strong>Editorial Workspace Template:</strong> Client-side markdown composition and live metrics. AI rewriting and longform synthesis connect in subsequent phases.
          </span>
        </div>
        <span className="font-semibold text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#DCEFE9]">
          Status: {studio.status.toUpperCase()}
        </span>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Document Outline Sidebar */}
        <aside className="w-64 border-r border-[#E6EBE9] bg-white p-4 hidden md:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#17212B]">
              <ListTree className="w-4 h-4 text-[#087F75]" />
              <span>Document Outline</span>
            </div>
            <div className="space-y-1">
              {outline.map((sec, i) => (
                <div
                  key={i}
                  className="px-2.5 py-1.5 rounded-lg text-xs text-[#667085] hover:bg-[#EFF7F5] hover:text-[#087F75] transition truncate cursor-pointer"
                  onClick={() => {
                    const idx = content.indexOf(sec);
                    if (idx !== -1 && textareaRef.current) {
                      textareaRef.current.focus();
                      textareaRef.current.setSelectionRange(idx, idx + sec.length);
                    }
                  }}
                >
                  <span className="text-[10px] text-[#667085] mr-1.5 font-mono">{i + 1}.</span>
                  <span>{sec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-[#FAFBFA] border border-[#E6EBE9] rounded-xl text-xs space-y-1">
            <div className="flex justify-between text-[#667085]">
              <span>Words:</span>
              <span className="font-semibold text-[#17212B]">{metrics.words}</span>
            </div>
            <div className="flex justify-between text-[#667085]">
              <span>Characters:</span>
              <span className="font-semibold text-[#17212B]">{metrics.chars}</span>
            </div>
            <div className="flex justify-between text-[#667085]">
              <span>Est. Read Time:</span>
              <span className="font-semibold text-[#087F75]">{metrics.readingTimeMins} min</span>
            </div>
          </div>
        </aside>

        {/* Center Paper Viewport */}
        <div className="flex-1 flex flex-col overflow-hidden bg-[#FAFBFA]">
          {/* Formatting Action Toolbar */}
          <div className="px-4 py-2 border-b border-[#E6EBE9] bg-white flex items-center justify-between text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => insertFormatting('**', '**')}
                className="p-1.5 rounded-lg hover:bg-[#EFF7F5] text-[#667085] hover:text-[#087F75]"
                title="Bold (Markdown **text**)"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertFormatting('*', '*')}
                className="p-1.5 rounded-lg hover:bg-[#EFF7F5] text-[#667085] hover:text-[#087F75]"
                title="Italic (Markdown *text*)"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertFormatting('\n- ')}
                className="p-1.5 rounded-lg hover:bg-[#EFF7F5] text-[#667085] hover:text-[#087F75]"
                title="Bullet List"
              >
                <List className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertFormatting('\n1. ')}
                className="p-1.5 rounded-lg hover:bg-[#EFF7F5] text-[#667085] hover:text-[#087F75]"
                title="Numbered List"
              >
                <ListOrdered className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertFormatting('\n> ')}
                className="p-1.5 rounded-lg hover:bg-[#EFF7F5] text-[#667085] hover:text-[#087F75]"
                title="Blockquote"
              >
                <Quote className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => insertFormatting('`', '`')}
                className="p-1.5 rounded-lg hover:bg-[#EFF7F5] text-[#667085] hover:text-[#087F75]"
                title="Inline Code"
              >
                <Code className="w-3.5 h-3.5" />
              </button>
            </div>

            <Button
              size="sm"
              variant="outline"
              onClick={handleExportMarkdown}
              className="text-xs h-7 px-2.5 flex items-center gap-1 border-[#E6EBE9]"
            >
              <Download className="w-3 h-3 text-[#087F75]" />
              <span>Export .md</span>
            </Button>
          </div>

          {/* Paper Editor Surface */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center">
            <div className="w-full max-w-3xl bg-white border border-[#E6EBE9] rounded-2xl shadow-xs p-6 sm:p-10 flex flex-col">
              <textarea
                ref={textareaRef}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={20}
                className="w-full flex-1 text-xs sm:text-sm text-[#17212B] leading-relaxed resize-none focus:outline-none font-sans"
                placeholder="Start writing..."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
