import { cn } from '@renderer/lib/cn';
import { useAppStore } from '@renderer/stores/app.store';
import type { NavigationModule } from '@shared/types';
import { Tooltip } from '../ui/Tooltip';

interface ModuleTab {
  id: NavigationModule;
  label: string;
  icon: React.ReactNode;
}

const modules: ModuleTab[] = [
  {
    id: 'profiles',
    label: 'Profiles',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M8 8a3 3 0 100-6 3 3 0 000 6zM2 14c0-2.761 2.686-5 6-5s6 2.239 6 5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'proxies',
    label: 'Proxies',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M8 2v4M8 10v4M2 8h4M10 8h4" strokeLinecap="round" />
        <circle cx="8" cy="8" r="2" />
      </svg>
    ),
  },
  {
    id: 'accounts',
    label: 'Accounts',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2" y="3" width="12" height="10" rx="1.5" />
        <path d="M5 7h6M5 9.5h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'captcha',
    label: 'Captcha',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2" y="2" width="12" height="12" rx="2" />
        <path d="M5 8l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'inbox',
    label: 'Inbox',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2" y="3" width="12" height="10" rx="1.5" />
        <path d="M2 5l6 4 6-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'browser',
    label: 'Browser',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="8" cy="8" r="6" />
        <path d="M2 8h12M8 2c-2 2-2 10 0 12M8 2c2 2 2 10 0 12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M3 12V8M6.5 12V5M10 12V7M13.5 12V3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function TopNav() {
  const { activeModule, setActiveModule } = useAppStore();

  return (
    <header className="h-11 bg-surface-900 border-b border-surface-600 flex items-center px-4 drag-region shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 mr-8 no-drag">
        <div className="w-6 h-6 hex-clip bg-primary-500 flex items-center justify-center">
          <span className="text-[9px] font-bold text-white">C</span>
        </div>
        <span className="text-sm-body font-semibold text-surface-100 tracking-wide">Carbon</span>
      </div>

      {/* Module Tabs */}
      <nav className="flex items-center gap-1 no-drag">
        {modules.map((mod) => (
          <Tooltip key={mod.id} content={mod.label} side="bottom">
            <button
              onClick={() => setActiveModule(mod.id)}
              className={cn(
                'relative flex items-center gap-1.5 px-3 py-1.5 rounded-input text-xs-label font-medium',
                'transition-colors duration-hover',
                activeModule === mod.id
                  ? 'text-surface-100 bg-surface-700'
                  : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800'
              )}
            >
              {/* Hex icon container */}
              <div
                className={cn(
                  'w-5 h-5 hex-clip flex items-center justify-center',
                  activeModule === mod.id ? 'bg-primary-500/20' : 'bg-surface-700'
                )}
              >
                {mod.icon}
              </div>
              <span className="hidden lg:inline">{mod.label}</span>
              {activeModule === mod.id && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary-500 rounded-full" />
              )}
            </button>
          </Tooltip>
        ))}
      </nav>

      {/* Right side controls */}
      <div className="ml-auto flex items-center gap-2 no-drag">
        <Tooltip content="Command Palette (Ctrl+K)" side="bottom">
          <button className="p-1.5 text-surface-400 hover:text-surface-200 rounded-input hover:bg-surface-700 transition-colors duration-hover">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
              <circle cx="6" cy="6" r="4.5" />
              <path d="M9.5 9.5L12.5 12.5" strokeLinecap="round" />
            </svg>
          </button>
        </Tooltip>
        <Tooltip content="Settings" side="bottom">
          <button className="p-1.5 text-surface-400 hover:text-surface-200 rounded-input hover:bg-surface-700 transition-colors duration-hover">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
              <circle cx="7" cy="7" r="2" />
              <path d="M7 1v2M7 11v2M1 7h2M11 7h2M2.8 2.8l1.4 1.4M9.8 9.8l1.4 1.4M11.2 2.8l-1.4 1.4M4.2 9.8l-1.4 1.4" strokeLinecap="round" />
            </svg>
          </button>
        </Tooltip>
      </div>
    </header>
  );
}
