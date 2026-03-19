import React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { cn } from '@renderer/lib/cn';

interface CheckboxProps {
  checked?: boolean | 'indeterminate';
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  id?: string;
}

export function Checkbox({ checked, onCheckedChange, className, id }: CheckboxProps) {
  return (
    <CheckboxPrimitive.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      className={cn(
        'h-4 w-4 rounded-sm border border-surface-500 bg-surface-900',
        'transition-colors duration-toggle',
        'data-[state=checked]:bg-primary-500 data-[state=checked]:border-primary-500',
        'data-[state=indeterminate]:bg-primary-500 data-[state=indeterminate]:border-primary-500',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400',
        className
      )}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-white">
        {checked === 'indeterminate' ? (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <rect x="2" y="4.5" width="6" height="1.5" rx="0.5" fill="currentColor" />
          </svg>
        ) : (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5L4 7L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
