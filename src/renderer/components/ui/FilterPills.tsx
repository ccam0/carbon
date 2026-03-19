import { cn } from '@renderer/lib/cn';

interface FilterPillsProps<T extends string> {
  options: Array<{ value: T; label: string }>;
  activeValue: T | null;
  onChange: (value: T | null) => void;
}

export function FilterPills<T extends string>({ options, activeValue, onChange }: FilterPillsProps<T>) {
  return (
    <div className="flex gap-1">
      <button
        onClick={() => onChange(null)}
        className={cn(
          'px-2.5 py-1 rounded-full text-xs-label font-medium transition-colors duration-hover',
          activeValue === null
            ? 'bg-primary-500 text-white'
            : 'bg-surface-700 text-surface-400 hover:bg-surface-600 hover:text-surface-200'
        )}
      >
        All
      </button>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(activeValue === opt.value ? null : opt.value)}
          className={cn(
            'px-2.5 py-1 rounded-full text-xs-label font-medium transition-colors duration-hover',
            activeValue === opt.value
              ? 'bg-primary-500 text-white'
              : 'bg-surface-700 text-surface-400 hover:bg-surface-600 hover:text-surface-200'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
