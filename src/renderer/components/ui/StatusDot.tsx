import { cn } from '@renderer/lib/cn';

type Status = 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface StatusDotProps {
  status: Status;
  className?: string;
}

const statusColors: Record<Status, string> = {
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  error: 'bg-error-500',
  info: 'bg-info-500',
  neutral: 'bg-surface-500',
};

export function StatusDot({ status, className }: StatusDotProps) {
  return (
    <span className={cn('inline-block h-2 w-2 rounded-full', statusColors[status], className)} />
  );
}
