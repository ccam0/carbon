import React, { useEffect, useState, useCallback } from 'react';
import { cn } from '@renderer/lib/cn';

type ToastVariant = 'success' | 'error' | 'warning' | 'info';

interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

let toastListeners: Array<(toast: ToastItem) => void> = [];
let nextId = 0;

export function showToast(message: string, variant: ToastVariant = 'info') {
  const toast: ToastItem = { id: String(++nextId), message, variant };
  toastListeners.forEach((fn) => fn(toast));
}

const variantStyles: Record<ToastVariant, string> = {
  success: 'border-success-500/30 bg-success-500/10',
  error: 'border-error-500/30 bg-error-500/10',
  warning: 'border-warning-500/30 bg-warning-500/10',
  info: 'border-info-500/30 bg-info-500/10',
};

const variantIcons: Record<ToastVariant, React.ReactNode> = {
  success: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-success-500">
      <path d="M3.5 7L6 9.5L10.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  error: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-error-500">
      <path d="M4.5 4.5L9.5 9.5M9.5 4.5L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-warning-500">
      <path d="M7 4.5V7.5M7 9.5V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  info: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-info-500">
      <path d="M7 5V5M7 7V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((toast: ToastItem) => {
    setToasts((prev) => [...prev, toast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== toast.id));
    }, 3000);
  }, []);

  useEffect(() => {
    toastListeners.push(addToast);
    return () => {
      toastListeners = toastListeners.filter((fn) => fn !== addToast);
    };
  }, [addToast]);

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto px-4 py-2.5 rounded-card border flex items-center gap-2',
            'bg-surface-800 text-surface-200 text-sm-body shadow-lg',
            'animate-fade-in',
            variantStyles[toast.variant]
          )}
        >
          {variantIcons[toast.variant]}
          {toast.message}
        </div>
      ))}
    </div>
  );
}
