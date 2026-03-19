import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '@renderer/lib/cn';

interface ToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function Toggle({ checked, onCheckedChange, label, className }: ToggleProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <SwitchPrimitive.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        className={cn(
          'relative h-5 w-9 rounded-full transition-colors duration-toggle',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400',
          checked ? 'bg-primary-500' : 'bg-surface-600'
        )}
      >
        <SwitchPrimitive.Thumb
          className={cn(
            'block h-3.5 w-3.5 rounded-full bg-white shadow-sm',
            'transition-transform duration-toggle',
            checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
          )}
        />
      </SwitchPrimitive.Root>
      {label && <span className="text-sm-body text-surface-300">{label}</span>}
    </div>
  );
}
