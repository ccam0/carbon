import React, { useCallback } from 'react';
import type { Profile } from '@shared/types';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { Checkbox } from '../../ui/Checkbox';
import { cn } from '@renderer/lib/cn';
import { relativeTime } from '@renderer/lib/time';

interface ProfilesTableProps {
  profiles: Profile[];
}

const CARD_BRAND_LABELS: Record<string, string> = {
  visa: 'Visa',
  mastercard: 'MC',
  amex: 'Amex',
  discover: 'Disc',
};

export function ProfilesTable({ profiles }: ProfilesTableProps) {
  const {
    selectedIds,
    toggleSelection,
    selectAll,
    clearSelection,
    setEditingProfileId,
    groups,
  } = useProfilesStore();

  const allSelected = profiles.length > 0 && selectedIds.size === profiles.length;
  const someSelected = selectedIds.size > 0 && !allSelected;

  const handleHeaderCheck = useCallback(() => {
    if (allSelected || someSelected) {
      clearSelection();
    } else {
      selectAll();
    }
  }, [allSelected, someSelected, clearSelection, selectAll]);

  const getGroupName = (groupId: string | null) => {
    if (!groupId) return '';
    return groups.find((g) => g.id === groupId)?.name ?? '';
  };

  const getGroupColor = (groupId: string | null) => {
    if (!groupId) return undefined;
    return groups.find((g) => g.id === groupId)?.color;
  };

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full">
        <thead className="sticky top-0 z-10">
          <tr className="bg-surface-900 border-b border-surface-600">
            <th className="w-10 px-3 py-2">
              <Checkbox
                checked={allSelected ? true : someSelected ? 'indeterminate' : false}
                onCheckedChange={handleHeaderCheck}
              />
            </th>
            <th className="text-left text-xs-label font-medium text-surface-400 px-3 py-2">Name</th>
            <th className="text-left text-xs-label font-medium text-surface-400 px-3 py-2">Email</th>
            <th className="text-left text-xs-label font-medium text-surface-400 px-3 py-2 w-[120px]">Card</th>
            <th className="text-left text-xs-label font-medium text-surface-400 px-3 py-2 w-[120px]">Group</th>
            <th className="text-left text-xs-label font-medium text-surface-400 px-3 py-2 w-[100px]">Created</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map((profile) => {
            const isSelected = selectedIds.has(profile.id);
            const groupColor = getGroupColor(profile.groupId);

            return (
              <tr
                key={profile.id}
                className={cn(
                  'border-b border-surface-600/50 cursor-pointer transition-colors duration-hover',
                  isSelected ? 'bg-primary-500/10' : 'hover:bg-surface-800/50'
                )}
                onClick={() => setEditingProfileId(profile.id)}
              >
                <td className="w-10 px-3 py-2" onClick={(e) => e.stopPropagation()}>
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => toggleSelection(profile.id)}
                  />
                </td>
                <td className="px-3 py-2 text-sm-body text-surface-200">
                  {profile.billingFirstName} {profile.billingLastName}
                </td>
                <td className="px-3 py-2 text-sm-body text-surface-400">
                  {profile.billingEmail}
                </td>
                <td className="px-3 py-2 text-sm-body text-surface-400 w-[120px]">
                  <span className="inline-flex items-center gap-1.5">
                    {profile.cardBrand && (
                      <span className="text-xs-label font-medium text-surface-300">
                        {CARD_BRAND_LABELS[profile.cardBrand] ?? profile.cardBrand}
                      </span>
                    )}
                    <span className="font-mono text-xs-label">
                      •••• {profile.cardNumber.slice(-4)}
                    </span>
                  </span>
                </td>
                <td className="px-3 py-2 text-sm-body text-surface-400 w-[120px]">
                  {profile.groupId && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: groupColor }}
                      />
                      <span className="truncate">{getGroupName(profile.groupId)}</span>
                    </span>
                  )}
                </td>
                <td className="px-3 py-2 text-xs-label text-surface-500 w-[100px]">
                  {relativeTime(profile.createdAt)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
