import React from 'react';
import { cn } from '@renderer/lib/cn';

interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onClear?: () => void;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, onClear, ...props }, ref) => {
    return (
      <div className="relative">
        <svg
          className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-surface-500"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="7" cy="7" r="5.5" />
          <path d="M11 11L14 14" strokeLinecap="round" />
        </svg>
        <input
          ref={ref}
          type="text"
          value={value}
          className={cn(
            'h-8 w-full rounded-input bg-surface-900 pl-8 pr-8 text-sm-body text-surface-200',
            'border border-surface-600 placeholder:text-surface-500',
            'focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent',
            'transition-colors duration-hover',
            className
          )}
          {...props}
        />
        {value && String(value).length > 0 && onClear && (
          <button
            onClick={onClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-surface-500 hover:text-surface-300"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 3L9 9M9 3L3 9" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';
