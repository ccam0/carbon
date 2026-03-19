import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8">
      {/* Hex grid pattern */}
      <div className="relative mb-6 w-20 h-20">
        <div className="absolute inset-0 hex-clip bg-surface-800" />
        <div className="absolute inset-1.5 hex-clip bg-surface-900 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-surface-500">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <h3 className="text-md-section font-semibold text-surface-200 mb-1">{title}</h3>
      <p className="text-sm-body text-surface-400 text-center max-w-xs mb-4">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
