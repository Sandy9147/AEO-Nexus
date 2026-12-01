'use client';

import * as React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '../lib/utils';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

export interface ToastItem extends Required<Pick<ToastInput, 'title' | 'variant'>> {
  id: string;
  description?: string;
}

interface ToastContextValue {
  toast: (input: ToastInput) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined);

const TOAST_STYLES: Record<ToastVariant, string> = {
  info: 'border-nexus-secondary bg-nexus-surface text-nexus-text',
  success: 'border-nexus-success/40 bg-nexus-surface text-nexus-text',
  warning: 'border-nexus-warning/40 bg-nexus-surface text-nexus-text',
  danger: 'border-nexus-danger/40 bg-nexus-surface text-nexus-text',
};

const TOAST_ICONS: Record<ToastVariant, { Icon: typeof Info; cls: string }> = {
  info: { Icon: Info, cls: 'text-nexus-primary' },
  success: { Icon: CheckCircle2, cls: 'text-nexus-success' },
  warning: { Icon: AlertTriangle, cls: 'text-nexus-warning' },
  danger: { Icon: AlertCircle, cls: 'text-nexus-danger' },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timersRef = React.useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = React.useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const dismissAll = React.useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  const toast = React.useCallback(
    ({ title, description, variant = 'info', durationMs = 4500 }: ToastInput) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-4), { id, title, description, variant }]);
      if (durationMs > 0) {
        const timer = setTimeout(() => dismiss(id), durationMs);
        timersRef.current.set(id, timer);
      }
      return id;
    },
    [dismiss],
  );

  React.useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const value = React.useMemo(
    () => ({ toast, dismiss, dismissAll }),
    [toast, dismiss, dismissAll],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-label="Notifications"
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-full max-w-sm pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((item) => {
          const { Icon, cls } = TOAST_ICONS[item.variant];
          return (
            <div
              key={item.id}
              role={item.variant === 'danger' ? 'alert' : 'status'}
              className={cn(
                'pointer-events-auto rounded-xl border p-3.5 shadow-dropdown flex items-start gap-3',
                TOAST_STYLES[item.variant],
              )}
            >
              <Icon className={cn('w-4 h-4 shrink-0 mt-0.5', cls)} aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-nexus-text">{item.title}</p>
                {item.description && (
                  <p className="text-xs text-nexus-muted mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
