import React from 'react';
import { cn } from '@renderer/lib/cn';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-surface-700 text-surface-300',
  primary: 'bg-primary-500/20 text-primary-300',
  success: 'bg-success-500/20 text-success-400',
  warning: 'bg-warning-500/20 text-warning-400',
  error: 'bg-error-500/20 text-error-400',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs-label font-medium',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
