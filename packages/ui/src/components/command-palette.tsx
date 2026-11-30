'use client';

import * as React from 'react';
import { ALL_STUDIOS } from '../studios/studio-registry';
import { Search, Sparkles, X, ArrowRight, CornerDownLeft } from 'lucide-react';

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate?: (route: string) => void;
}

export function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Keyboard shortcut listener for Cmd+K / Ctrl+K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredStudios = ALL_STUDIOS.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.tagline.toLowerCase().includes(query.toLowerCase()) ||
    s.pillar.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 8);

  const handleSelect = (route: string) => {
    onClose();
    if (onNavigate) {
      onNavigate(route);
    } else if (typeof window !== 'undefined') {
      window.location.href = route;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-nexus-text/40 backdrop-blur-xs">
      <div
        className="w-full max-w-xl bg-nexus-surface border border-nexus-border rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
      >
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-nexus-border flex items-center gap-3">
          <Search className="w-5 h-5 text-nexus-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 28 studios, workflows, or actions... (Cmd+K)"
            className="flex-1 bg-transparent text-xs sm:text-sm text-nexus-text placeholder:text-nexus-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[11px] font-semibold text-nexus-muted uppercase tracking-wider">
            AI Studios ({filteredStudios.length})
          </div>

          {filteredStudios.length === 0 ? (
            <div className="p-6 text-center text-xs text-nexus-muted">
              No studios found matching "{query}".
            </div>
          ) : (
            filteredStudios.map((studio) => (
              <button
                key={studio.id}
                type="button"
                onClick={() => handleSelect(studio.route)}
                className="w-full text-left p-2.5 rounded-xl hover:bg-nexus-surface-hover transition flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-nexus-primary/10 text-nexus-primary flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-nexus-text group-hover:text-nexus-primary transition">
                      {studio.name}
                    </div>
                    <div className="text-[11px] text-nexus-muted line-clamp-1">
                      {studio.tagline}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-nexus-muted px-2 py-0.5 rounded-md bg-nexus-bg border border-nexus-border">
                    {studio.pillar}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-nexus-muted group-hover:text-nexus-primary group-hover:translate-x-0.5 transition" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-nexus-bg border-t border-nexus-border flex items-center justify-between text-[11px] text-nexus-muted">
          <span>Navigate with arrow keys</span>
          <span className="flex items-center gap-1 font-mono">
            <CornerDownLeft className="w-3 h-3" /> Select
          </span>
        </div>
      </div>
    </div>
  );
}
