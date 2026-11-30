import * as React from 'react';
import { cn } from '../lib/utils';

export interface NotificationProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  onDismiss?: () => void;
}

export function Notification({
  className,
  variant = 'info',
  title,
  children,
  onDismiss,
  ...props
}: NotificationProps) {
  const variants = {
    info: 'bg-[#EFF7F5] border-[#DCEFE9] text-[#17212B]',
    success: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#16865D]',
    warning: 'bg-[#FFFBEB] border-[#FDE68A] text-[#92400E]',
    danger: 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]',
  };

  const badgeColors = {
    info: 'text-[#087F75]',
    success: 'text-[#16865D]',
    warning: 'text-[#D99A32]',
    danger: 'text-[#D9534F]',
  };

  return (
    <div
      role="alert"
      className={cn(
        'relative w-full rounded-lg border p-4 shadow-sm flex items-start gap-3',
        variants[variant],
        className,
      )}
      {...props}
    >
      <div className={cn('text-lg font-bold select-none', badgeColors[variant])}>
        {variant === 'info' && 'ℹ'}
        {variant === 'success' && '✓'}
        {variant === 'warning' && '⚠'}
        {variant === 'danger' && '✕'}
      </div>

      <div className="flex-1 text-sm">
        {title && <h5 className="font-semibold leading-none tracking-tight mb-1">{title}</h5>}
        <div className="text-sm opacity-90">{children}</div>
      </div>

      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-gray-400 hover:text-gray-600 text-sm font-semibold p-1 leading-none cursor-pointer"
          aria-label="Dismiss"
        >
          ✕
        </button>
      )}
    </div>
  );
}
