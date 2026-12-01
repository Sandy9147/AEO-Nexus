'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useFocusTrap } from '../lib/focus';
import { Button } from './button';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  side?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

const WIDTH_MAP = {
  sm: 'max-w-xs',
  md: 'max-w-md',
  lg: 'max-w-xl',
} as const;

export function Drawer({
  isOpen,
  onClose,
  title,
  description,
  side = 'right',
  size = 'md',
  children,
  footer,
  className,
}: DrawerProps) {
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();
  const descId = React.useId();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  useFocusTrap({
    isOpen,
    containerRef: drawerRef,
    onClose,
    closeOnEscape: true,
    lockBodyScroll: true,
  });

  if (!isOpen) return null;

  const content = (
    <div
      className={cn(
        'fixed inset-0 z-50 flex',
        side === 'right' ? 'justify-end' : 'justify-start',
      )}
    >
      <div
        className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cn(
          'relative z-50 h-full w-full bg-nexus-surface shadow-modal flex flex-col outline-none',
          side === 'right' ? 'border-l border-nexus-border' : 'border-r border-nexus-border',
          WIDTH_MAP[size],
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-nexus-border shrink-0">
          <div className="min-w-0">
            <h2 id={titleId} className="text-base font-semibold text-nexus-text">
              {title}
            </h2>
            {description && (
              <p id={descId} className="text-xs text-nexus-muted mt-0.5 leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 text-nexus-text">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-nexus-border bg-nexus-bg shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  if (mounted && typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
}
