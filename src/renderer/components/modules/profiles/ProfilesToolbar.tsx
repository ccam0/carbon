import { useState } from 'react';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { Button } from '../../ui/Button';
import { SearchInput } from '../../ui/SearchInput';
import { FilterPills } from '../../ui/FilterPills';
import { Badge } from '../../ui/Badge';
import { GenerateModal } from './GenerateModal';

interface ProfilesToolbarProps {
  profileCount: number;
}

const cardTypeOptions = [
  { value: 'visa', label: 'Visa' },
  { value: 'mastercard', label: 'MC' },
  { value: 'amex', label: 'Amex' },
  { value: 'discover', label: 'Discover' },
];

export function ProfilesToolbar({ profileCount }: ProfilesToolbarProps) {
  const {
    searchQuery,
    setSearchQuery,
    cardTypeFilter,
    setCardTypeFilter,
    setEditingProfileId,
    selectedIds,
  } = useProfilesStore();

  const [showGenerate, setShowGenerate] = useState(false);

  return (
    <>
      <div className="flex items-center gap-3 px-4 py-3 border-b border-surface-600">
        <SearchInput
          placeholder="Search profiles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClear={() => setSearchQuery('')}
          className="w-64"
        />

        <FilterPills
          options={cardTypeOptions}
          activeValue={cardTypeFilter}
          onChange={setCardTypeFilter}
        />

        <div className="ml-auto flex items-center gap-2">
          <Badge>
            {selectedIds.size > 0
              ? `${selectedIds.size} of ${profileCount} selected`
              : `${profileCount} profiles`}
          </Badge>

          <Button variant="secondary" size="sm" onClick={() => setShowGenerate(true)}>
            Generate
          </Button>
          <Button size="sm" onClick={() => setEditingProfileId('new')}>
            New Profile
          </Button>
        </div>
      </div>

      <GenerateModal open={showGenerate} onClose={() => setShowGenerate(false)} />
    </>
  );
}
