import React, { useState } from 'react';
import { cn } from '@renderer/lib/cn';
import { useAppStore } from '@renderer/stores/app.store';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { Button } from '../ui/Button';

export function Sidebar() {
  const { activeModule, sidebarCollapsed, toggleSidebar } = useAppStore();

  return (
    <aside
      className={cn(
        'h-full bg-surface-900 border-r border-surface-600 flex flex-col shrink-0 transition-all duration-panel',
        sidebarCollapsed ? 'w-16' : 'w-[220px]'
      )}
    >
      {/* Collapse toggle */}
      <div className="flex items-center justify-end px-2 py-2">
        <button
          onClick={toggleSidebar}
          className="p-1 text-surface-500 hover:text-surface-300 rounded-input hover:bg-surface-700 transition-colors duration-hover"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            className={cn('transition-transform duration-panel', sidebarCollapsed && 'rotate-180')}
          >
            <path d="M9 3L5 7L9 11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Module-specific sidebar content */}
      <div className="flex-1 overflow-y-auto px-2">
        {activeModule === 'profiles' && <ProfilesSidebar collapsed={sidebarCollapsed} />}
        {activeModule !== 'profiles' && (
          <div className="py-4 px-2">
            {!sidebarCollapsed && (
              <p className="text-xs-label text-surface-500 text-center">
                Coming soon
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

function ProfilesSidebar({ collapsed }: { collapsed: boolean }) {
  const { groups, activeGroupId, setActiveGroupId, createGroup } = useProfilesStore();
  const [showNewGroup, setShowNewGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');

  const handleCreateGroup = async () => {
    if (!newGroupName.trim()) return;
    await createGroup({ name: newGroupName.trim() });
    setNewGroupName('');
    setShowNewGroup(false);
  };

  return (
    <div className="space-y-1">
      {/* All Profiles */}
      <button
        onClick={() => setActiveGroupId(null)}
        className={cn(
          'w-full flex items-center gap-2 px-2 py-1.5 rounded-input text-xs-label',
          'transition-colors duration-hover',
          activeGroupId === null
            ? 'bg-surface-700 text-surface-100'
            : 'text-surface-400 hover:bg-surface-800 hover:text-surface-200'
        )}
      >
        <span className="w-2 h-2 rounded-full bg-surface-400" />
        {!collapsed && <span>All Profiles</span>}
      </button>

      {/* Groups */}
      {groups.map((group) => (
        <button
          key={group.id}
          onClick={() => setActiveGroupId(group.id)}
          className={cn(
            'w-full flex items-center gap-2 px-2 py-1.5 rounded-input text-xs-label',
            'transition-colors duration-hover',
            activeGroupId === group.id
              ? 'bg-surface-700 text-surface-100'
              : 'text-surface-400 hover:bg-surface-800 hover:text-surface-200'
          )}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: group.color }}
          />
          {!collapsed && (
            <span className="truncate">{group.name}</span>
          )}
        </button>
      ))}

      {/* New Group */}
      {!collapsed && (
        <>
          {showNewGroup ? (
            <div className="px-1 py-1">
              <input
                autoFocus
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCreateGroup();
                  if (e.key === 'Escape') {
                    setShowNewGroup(false);
                    setNewGroupName('');
                  }
                }}
                onBlur={() => {
                  if (newGroupName.trim()) handleCreateGroup();
                  else setShowNewGroup(false);
                }}
                placeholder="Group name..."
                className="w-full h-7 px-2 rounded-input bg-surface-800 border border-surface-600 text-xs-label text-surface-200 placeholder:text-surface-500 focus:outline-none focus:ring-1 focus:ring-primary-400"
              />
            </div>
          ) : (
            <button
              onClick={() => setShowNewGroup(true)}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded-input text-xs-label text-surface-500 hover:text-surface-300 hover:bg-surface-800 transition-colors duration-hover"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 1v8M1 5h8" strokeLinecap="round" />
              </svg>
              <span>New Group</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
