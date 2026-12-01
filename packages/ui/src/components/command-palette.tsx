'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { ALL_STUDIOS } from '../studios/studio-registry';
import { Search, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { useFocusTrap } from '../lib/focus';
import { StudioIcon } from './studio-icon';

export interface CommandPaletteItem {
  id: string;
  label: string;
  description?: string;
  group: string;
  route: string;
  iconName?: string;
}

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen?: () => void;
  onNavigate?: (route: string) => void;
  extraItems?: CommandPaletteItem[];
  placeholder?: string;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpen,
  onNavigate,
  extraItems = [],
  placeholder = 'Search all 28 studios, workflows, or pages... (Cmd+K)',
}: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [mounted, setMounted] = React.useState(false);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listboxId = React.useId();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  // Global Cmd+K / Ctrl+K toggle
  React.useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          onOpen?.();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose, onOpen]);

  useFocusTrap({
    isOpen,
    containerRef: dialogRef,
    onClose,
    closeOnEscape: true,
    initialFocusRef: inputRef,
    lockBodyScroll: true,
  });

  const normalizedQuery = query.trim().toLowerCase();

  const items: CommandPaletteItem[] = React.useMemo(() => {
    const studioItems: CommandPaletteItem[] = ALL_STUDIOS.map((s) => ({
      id: s.id,
      label: s.name,
      description: s.tagline,
      group: s.pillar,
      route: s.route,
      iconName: s.iconName,
    }));

    const combined = [...extraItems, ...studioItems];
    if (!normalizedQuery) return combined.slice(0, 12);

    return combined
      .filter(
        (item) =>
          item.label.toLowerCase().includes(normalizedQuery) ||
          (item.description && item.description.toLowerCase().includes(normalizedQuery)) ||
          item.group.toLowerCase().includes(normalizedQuery),
      )
      .slice(0, 12);
  }, [extraItems, normalizedQuery]);

  React.useEffect(() => {
    setActiveIndex(0);
  }, [normalizedQuery]);

  const handleSelect = React.useCallback(
    (route: string) => {
      onClose();
      if (onNavigate) {
        onNavigate(route);
      } else if (typeof window !== 'undefined') {
        window.location.href = route;
      }
    },
    [onClose, onNavigate],
  );

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % items.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveIndex(items.length - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = items[activeIndex];
      if (target) {
        handleSelect(target.route);
      }
    }
  };

  if (!isOpen) return null;

  const activeItem = items[activeIndex];

  const paletteContent = (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative z-50 w-full max-w-xl bg-nexus-surface border border-nexus-border rounded-2xl shadow-modal overflow-hidden flex flex-col outline-none"
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        tabIndex={-1}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-nexus-border flex items-center gap-3">
          <Search className="w-5 h-5 text-nexus-primary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={activeItem ? `${listboxId}-${activeItem.id}` : undefined}
            aria-label="Search studios and navigation"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-xs sm:text-sm text-nexus-text placeholder:text-nexus-text-tertiary focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Results List */}
        <div
          id={listboxId}
          role="listbox"
          aria-label="Command results"
          className="max-h-80 overflow-y-auto p-2 space-y-1"
        >
          <div className="px-2 py-1 text-[11px] font-semibold text-nexus-muted uppercase tracking-wider">
            Results ({items.length})
          </div>

          {items.length === 0 ? (
            <div className="p-6 text-center text-xs text-nexus-muted">
              No studios or pages found matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  id={`${listboxId}-${item.id}`}
                  role="option"
                  aria-selected={isSelected}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item.route)}
                  className={cn(
                    'w-full text-left p-2.5 rounded-xl transition-colors flex items-center justify-between gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary',
                    isSelected ? 'bg-nexus-light-teal' : 'hover:bg-nexus-surface-hover',
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-nexus-primary/10 text-nexus-primary flex items-center justify-center shrink-0">
                      <StudioIcon name={item.iconName} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={cn(
                          'text-xs font-semibold truncate transition-colors',
                          isSelected ? 'text-nexus-primary' : 'text-nexus-text group-hover:text-nexus-primary',
                        )}
                      >
                        {item.label}
                      </div>
                      {item.description && (
                        <div className="text-[11px] text-nexus-muted line-clamp-1">
                          {item.description}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block text-[10px] text-nexus-muted px-2 py-0.5 rounded-md bg-nexus-bg border border-nexus-border">
                      {item.group}
                    </span>
                    <ArrowRight
                      className={cn(
                        'w-3.5 h-3.5 transition-transform',
                        isSelected
                          ? 'text-nexus-primary translate-x-0.5'
                          : 'text-nexus-muted group-hover:text-nexus-primary',
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-nexus-bg border-t border-nexus-border flex items-center justify-between text-[11px] text-nexus-muted">
          <span>Use ↑↓ arrows to navigate, Esc to close</span>
          <span className="flex items-center gap-1 font-mono">
            <CornerDownLeft className="w-3 h-3" aria-hidden="true" /> Select
          </span>
        </div>
      </div>
    </div>
  );

  if (mounted && typeof document !== 'undefined') {
    return createPortal(paletteContent, document.body);
  }

  return paletteContent;
}
