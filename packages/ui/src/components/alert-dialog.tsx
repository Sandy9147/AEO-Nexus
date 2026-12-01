'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useFocusTrap } from '../lib/focus';
import { Button } from './button';

export interface AlertDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'danger';
  isLoading?: boolean;
}

export function AlertDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  isLoading = false,
}: AlertDialogProps) {
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const cancelBtnRef = React.useRef<HTMLButtonElement>(null);
  const titleId = React.useId();
  const descId = React.useId();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  useFocusTrap({
    isOpen,
    containerRef: dialogRef,
    onClose: isLoading ? undefined : onClose,
    closeOnEscape: !isLoading,
    initialFocusRef: cancelBtnRef,
    lockBodyScroll: true,
  });

  if (!isOpen) return null;

  const content = (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-nexus-text/50 backdrop-blur-sm"
        onClick={isLoading ? undefined : onClose}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        tabIndex={-1}
        className="relative z-50 w-full max-w-md rounded-2xl border border-nexus-border bg-nexus-surface p-6 shadow-modal outline-none"
      >
        <div className="flex items-start gap-3.5">
          {variant === 'danger' && (
            <div
              className="w-10 h-10 rounded-xl bg-nexus-danger-muted text-nexus-danger flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-base font-semibold text-nexus-text">
              {title}
            </h2>
            <p id={descId} className="text-sm text-nexus-muted mt-1.5 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className={cn('flex items-center justify-end gap-2 mt-6')}>
          <Button
            ref={cancelBtnRef}
            type="button"
            variant="outline"
            size="sm"
            disabled={isLoading}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={variant === 'danger' ? 'danger' : 'primary'}
            size="sm"
            isLoading={isLoading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );

  if (mounted && typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }
  return content;
}
