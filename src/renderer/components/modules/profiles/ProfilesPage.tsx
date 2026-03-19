import { useEffect, useMemo } from 'react';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { ProfilesToolbar } from './ProfilesToolbar';
import { ProfilesTable } from './ProfilesTable';
import { ProfileEditor } from './ProfileEditor';
import { BulkActionBar } from './BulkActionBar';
import { EmptyState } from '../../ui/EmptyState';

export function ProfilesPage() {
  const {
    profiles,
    loadProfiles,
    loadGroups,
    selectedIds,
    editingProfileId,
    setEditingProfileId,
    searchQuery,
    cardTypeFilter,
    isLoading,
  } = useProfilesStore();

  useEffect(() => {
    loadProfiles();
    loadGroups();
  }, []);

  const filteredProfiles = useMemo(() => {
    let result = profiles;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.billingFirstName.toLowerCase().includes(q) ||
          p.billingLastName.toLowerCase().includes(q) ||
          p.billingEmail.toLowerCase().includes(q) ||
          p.billingAddress1.toLowerCase().includes(q) ||
          p.cardNumber.slice(-4).includes(q)
      );
    }

    if (cardTypeFilter) {
      result = result.filter((p) => p.cardBrand === cardTypeFilter);
    }

    return result;
  }, [profiles, searchQuery, cardTypeFilter]);

  const editingProfile = editingProfileId
    ? profiles.find((p) => p.id === editingProfileId) ?? null
    : null;

  return (
    <div className="h-full flex flex-col relative">
      <ProfilesToolbar profileCount={filteredProfiles.length} />

      {filteredProfiles.length === 0 && !isLoading ? (
        <EmptyState
          title="No profiles yet"
          description="Create your first profile to get started, or generate random profiles for testing."
          actionLabel="New Profile"
          onAction={() => setEditingProfileId('new')}
        />
      ) : (
        <ProfilesTable profiles={filteredProfiles} />
      )}

      {selectedIds.size > 0 && <BulkActionBar />}

      <ProfileEditor
        open={editingProfileId !== null}
        profile={editingProfileId === 'new' ? null : editingProfile}
        onClose={() => setEditingProfileId(null)}
      />
    </div>
  );
}
