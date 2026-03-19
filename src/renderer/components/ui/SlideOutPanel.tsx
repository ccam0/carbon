import React, { useEffect, useCallback } from 'react';
import { cn } from '@renderer/lib/cn';

interface SlideOutPanelProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
}

export function SlideOutPanel({
  open,
  onClose,
  title,
  children,
  footer,
  width = 450,
}: SlideOutPanelProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40 animate-fade-in"
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full z-50 bg-surface-800 border-l border-surface-600',
          'flex flex-col animate-slide-in-right'
        )}
        style={{ width }}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-surface-600">
            <h2 className="text-md-section font-semibold text-surface-100">{title}</h2>
            <button
              onClick={onClose}
              className="text-surface-400 hover:text-surface-200 transition-colors duration-hover"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4L12 12M12 4L4 12" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {/* Footer */}
        {footer && (
          <div className="px-6 py-3 border-t border-surface-600 flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </>
  );
}
