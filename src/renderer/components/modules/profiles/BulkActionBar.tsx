import { useState } from 'react';
import { useProfilesStore } from '@renderer/stores/profiles.store';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { showToast } from '../../ui/Toast';

export function BulkActionBar() {
  const { selectedIds, clearSelection, deleteSelected, groups, moveSelectedToGroup } =
    useProfilesStore();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const count = selectedIds.size;

  const handleDelete = async () => {
    await deleteSelected();
    showToast(`Deleted ${count} profiles`, 'success');
  };

  return (
    <>
      <div className="absolute bottom-0 left-0 right-0 bg-surface-800 border-t border-surface-600 px-4 py-2.5 flex items-center gap-3 animate-fade-in z-30">
        <span className="text-sm-body text-surface-300 font-medium">
          {count} selected
        </span>

        <div className="flex items-center gap-2 ml-4">
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete
          </Button>

          {groups.length > 0 && (
            <div className="relative group">
              <Button variant="secondary" size="sm">
                Move to Group
              </Button>
              <div className="absolute bottom-full left-0 mb-1 bg-surface-700 border border-surface-600 rounded-card shadow-lg py-1 min-w-[160px] hidden group-hover:block">
                <button
                  onClick={() => moveSelectedToGroup(null)}
                  className="w-full text-left px-3 py-1.5 text-xs-label text-surface-300 hover:bg-surface-600 hover:text-surface-100"
                >
                  No Group
                </button>
                {groups.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => moveSelectedToGroup(g.id)}
                    className="w-full text-left px-3 py-1.5 text-xs-label text-surface-300 hover:bg-surface-600 hover:text-surface-100 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: g.color }} />
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={clearSelection}
          className="ml-auto text-surface-500 hover:text-surface-300 transition-colors duration-hover"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M4 4L10 10M10 4L4 10" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        title="Delete Profiles"
        description={`Are you sure you want to delete ${count} profiles? This action cannot be undone.`}
        confirmLabel="Delete"
        variant="danger"
        onConfirm={handleDelete}
      />
    </>
  );
}
