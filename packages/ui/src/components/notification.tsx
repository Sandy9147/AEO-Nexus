import * as React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '../lib/utils';

export interface NotificationProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  onDismiss?: () => void;
}

const VARIANT_STYLES = {
  info: 'bg-nexus-light-teal border-nexus-secondary text-nexus-text',
  success: 'bg-nexus-success-muted border-nexus-success/30 text-nexus-text',
  warning: 'bg-nexus-warning-muted border-nexus-warning/40 text-nexus-warning-text',
  danger: 'bg-nexus-danger-muted border-nexus-danger/30 text-nexus-danger-text',
} as const;

const ICON_STYLES = {
  info: 'text-nexus-primary',
  success: 'text-nexus-success',
  warning: 'text-nexus-warning',
  danger: 'text-nexus-danger',
} as const;

const VARIANT_ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
} as const;

export function Notification({
  className,
  variant = 'info',
  title,
  children,
  onDismiss,
  role,
  ...props
}: NotificationProps) {
  const Icon = VARIANT_ICONS[variant];
  const computedRole = role ?? (variant === 'danger' || variant === 'warning' ? 'alert' : 'status');

  return (
    <div
      role={computedRole}
      className={cn(
        'relative w-full rounded-xl border p-4 shadow-sm flex items-start gap-3',
        VARIANT_STYLES[variant],
        className,
      )}
      {...props}
    >
      <Icon className={cn('w-5 h-5 shrink-0 mt-0.5', ICON_STYLES[variant])} aria-hidden="true" />

      <div className="flex-1 min-w-0 text-sm">
        {title && <p className="font-semibold leading-snug tracking-tight mb-1">{title}</p>}
        <div className="text-sm leading-relaxed opacity-95">{children}</div>
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg p-1 text-nexus-muted hover:text-nexus-text hover:bg-nexus-surface-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nexus-primary cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
