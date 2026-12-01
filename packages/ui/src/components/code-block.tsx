'use client';

import * as React from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '../lib/utils';

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({ code, language, title, className }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-nexus-border bg-nexus-bg overflow-hidden shadow-card',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-nexus-border bg-nexus-surface">
        <div className="flex items-center gap-2 min-w-0">
          {title && <span className="text-xs font-semibold text-nexus-text truncate">{title}</span>}
          {language && (
            <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-nexus-light-teal text-nexus-secondary-fg">
              {language}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Code copied to clipboard' : 'Copy code to clipboard'}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-nexus-muted hover:text-nexus-primary hover:bg-nexus-light-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-nexus-success" aria-hidden="true" />
              <span className="text-nexus-success">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-nexus-text">
        <code>{code}</code>
      </pre>
    </div>
  );
}
