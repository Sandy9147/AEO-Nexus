import * as React from 'react';
import { cn } from '../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
}

export function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
  const variants = {
    primary: 'bg-[#EFF7F5] text-[#087F75] border-[#DCEFE9]',
    secondary: 'bg-[#DCEFE9] text-[#066A63] border-transparent',
    success: 'bg-[#ECFDF5] text-[#16865D] border-[#A7F3D0]',
    warning: 'bg-[#FFFBEB] text-[#D99A32] border-[#FDE68A]',
    danger: 'bg-[#FEF2F2] text-[#D9534F] border-[#FECACA]',
    outline: 'border-[#E6EBE9] text-[#667085] bg-transparent',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
